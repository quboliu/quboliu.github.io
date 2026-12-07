---
author: "Changkun Ou"
pubDatetime: 2026-12-07T15:34:03Z
timezone: "UTC"
title: "Go Under the Hood: The Basic Idea of Garbage Collection and Write Barrier Techniques"
contentType: "repost"
area: "go"
lang: "en"
draft: false
featured: false
tags: ["repost", "Go", "garbage-collection", "write-barriers"]
description: "Sections 13.1 and 13.2 of Go Under the Hood, on reachability, tricolor invariants and the hybrid write barrier."
sourceDigest: "9870321fc0174a205386a20fcff2b00a6909ea48d8602e248721f54a1e61348f"
---

<aside class="source-note">

- [Changkun Ou](https://changkun.de/) · [13.1 The Basic Idea of Garbage Collection](https://golang.design/under-the-hood/en/part4memory/ch13gc/basic/) · [13.2 Write Barrier Techniques](https://golang.design/under-the-hood/en/part4memory/ch13gc/barrier/)
- © 2018–2026 The golang.design Initiative Authors · [CC BY-NC-ND 4.0](https://creativecommons.org/licenses/by-nc-nd/4.0/) · [MIT](/reposts/0281/book-code-license.txt)

</aside>



## 13.1 The Basic Idea of Garbage Collection

Garbage collection frees programs from releasing memory explicitly. The price is that the runtime
must work out for itself which memory will still be used and which can be reclaimed. This section
builds the concepts for the whole chapter: reachability as an approximation of liveness, mark-sweep
as a way to find and reclaim garbage, the tricolor abstraction as a description of a half-finished
mark, and the tricolor invariants as the correctness condition for concurrent marking. It ends with
where Go's collector stands among these choices, and why.

Dijkstra et al. divide a program with garbage collection into two roles
[[Dijkstra et al., 1978](#basic-ref-dijkstra-1978)]. The **mutator** is the user program; as far as
collection is concerned, all it does is modify references between objects, that is, add and delete
directed edges in the object graph. The **collector** is the part of the runtime that finds and
reclaims garbage. Most of the difficulty in this chapter comes from the two running at the same
time.

### 13.1.1 Reachability and Liveness

An object is **live** if the program will access it in the future. This property depends on the
program's future execution path and is undecidable in general. Collectors therefore use a
conservative approximation, **reachability**: starting from a set of roots, every object that can be
reached by following pointers is considered live, and all others are garbage. An object that cannot
be reached from the roots can never be accessed again, so reclaiming it is safe. The converse does
not hold: a reachable object may never be used again, such as an entry that is no longer read but
still sits in a global map. The collector reclaims only unreachable objects; objects that remain
reachable but unused are a memory leak in the program itself.

In Go the runtime enumerates the roots at the start of each mark phase. `mgc.go` describes root
marking this way: scan the stacks of all goroutines, and shade the heap pointers in globals and in
runtime data structures outside the heap [[Go Authors, 2026a](#basic-ref-go-authors-2026a)]. In terms of
the task division in `markroot`, the roots are the globals in the data and BSS segments, the stack
of each goroutine, the queues of finalizers and cleanup functions, and the finalizer, weak pointer
and cleanup records attached to spans ([13.10](https://golang.design/under-the-hood/en/part4memory/ch13gc/finalizer/))
[[Go Authors, 2026b](#basic-ref-go-authors-2026b)]. Registers are not a separate class of root: when a
goroutine stops at a safe point, the pointer values that are still live have already been saved on
the stack and are scanned with it ([13.7](https://golang.design/under-the-hood/en/part4memory/ch13gc/safe/)).

One direct consequence of reachability is that cyclic structures do not prevent collection. The
following program builds two cycles of two nodes that reference each other. One is attached to a
global variable; the other has no path from any root. The program uses `weak.Pointer` to observe
whether a node has been collected: a weak pointer does not keep its object alive, and `Value`
returns nil once the object is gone. `root = a` makes the first cycle reachable through the global,
while nothing holds a strong reference to the second cycle after `cycle` returns:

```go {run=true}
package main

import (
	"fmt"
	"runtime"
	"weak"
)

type node struct {
	next *node
	data [64]byte
}

var root *node // globals are part of the roots

// cycle builds two nodes that reference each other and returns weak
// pointers to them. If keep is true, the cycle is attached to the global root.
func cycle(keep bool) (weak.Pointer[node], weak.Pointer[node]) {
	a, b := new(node), new(node)
	a.next, b.next = b, a
	if keep {
		root = a
	}
	return weak.Make(a), weak.Make(b)
}

func main() {
	la, lb := cycle(true)
	da, db := cycle(false)
	runtime.GC()
	fmt.Println("cycle reachable from root:", la.Value() != nil, lb.Value() != nil)
	fmt.Println("unreachable cycle:        ", da.Value() != nil, db.Value() != nil)
}

```

The output is:

```
cycle reachable from root: true true
unreachable cycle:         false false

```

In the unreachable cycle each node is still referenced by the other, but that does not matter: the
collector only asks whether an object can be reached from a root. Reference-counting collectors fail
exactly here; 13.1.2 returns to this point.

Deciding reachability presupposes recognizing pointers. Go's collector is precise (also called
type-accurate): using type information and stack maps generated by the compiler, the runtime can
tell whether a word is a pointer or an integer, so it never treats an integer that happens to look
like an address as a pointer and retains memory that should be reclaimed. This precision arrived in
steps. The Go 1.1 release notes call the collector "more precise"; since Go 1.3, stack scanning is
precise too; and only after Go 1.4 rewrote most of the runtime from C to Go did the collector
become "fully precise" [[Go Authors, 2013](#basic-ref-go-authors-2013)]
[[Go Authors, 2014a](#basic-ref-go-authors-2014a)] [[Go Authors, 2014b](#basic-ref-go-authors-2014b)].
Asynchronous preemption, introduced in Go 1.14, left one exception: a goroutine may stop at an
arbitrary instruction, where there is no stack map, so the runtime scans the interrupted function's
frame and the frame that saved its registers conservatively, treating every word that points to an
allocated object as a pointer [[Clements, 2019](#basic-ref-clements-2019)]. Conservative scanning is
covered in [13.7](https://golang.design/under-the-hood/en/part4memory/ch13gc/safe/).

### 13.1.2 Mark-Sweep

The earliest garbage collection appears in McCarthy's 1960 paper describing the implementation of
Lisp [[McCarthy, 1960](#basic-ref-mccarthy-1960)]. When the free-storage list is exhausted, the program
starts a "reclamation cycle": it first finds all accessible cells by following the car and cdr
chains from the base registers and sets their sign bits negative; it then sweeps the whole
program-structure storage area, returns the cells whose sign bit is unchanged to the free-storage
list, and restores the sign bit of accessible cells to positive. This is **mark-sweep**: the mark
phase traverses the object graph from the roots and records every reachable object, and the sweep
phase walks the whole heap and reclaims the objects that were not recorded. In pseudocode:

```go
// Mark: traverse the object graph from the roots (pseudocode)
func mark(roots []*object) {
	var work []*object // marked but not yet scanned
	for _, r := range roots {
		shade(r, &work)
	}
	for len(work) > 0 {
		obj := work[len(work)-1]
		work = work[:len(work)-1]
		for _, child := range obj.pointers() {
			shade(child, &work)
		}
	}
}

func shade(obj *object, work *[]*object) {
	if obj != nil && !obj.marked {
		obj.marked = true
		*work = append(*work, obj)
	}
}

// Sweep: reclaim unmarked objects and clear the marks of live ones to
// prepare for the next cycle (pseudocode)
func sweep(heap []*object) {
	for _, obj := range heap {
		if obj.marked {
			obj.marked = false
		} else {
			free(obj)
		}
	}
}

```

Two other classic approaches are copying collection and reference counting. A copying collector
moves live objects into a fresh space and releases the old space as a whole, so there is no
fragmentation and allocation only bumps a pointer; the cost is that objects must be moved and every
pointer to them updated, and the classic semispace design also reserves half the heap. Reference
counting records, for each object, the number of pointers to it and reclaims the object as soon as
the count reaches zero, spreading reclamation work through the program's execution. But every
pointer write must update a count, which puts the overhead on the path the mutator executes most
often, and, as the previous example shows, objects in a cycle never reach zero and need separate
handling.

Go uses mark-sweep; its collector neither moves objects nor is generational. The comment at the top
of `mgc.go` summarizes these choices: the collector runs concurrently with the mutator threads, is
type-precise, and allows multiple collector threads to run in parallel; it is a concurrent
mark-sweep collector that uses write barriers, is non-generational and non-compacting; allocation is
done using per-P, size-segregated allocation areas to minimize fragmentation and to eliminate
locking in the common case [[Go Authors, 2026a](#basic-ref-go-authors-2026a)].

Hudson explained the reasons for not moving objects in his 2018 ISMM keynote
[[Hudson, 2018](#basic-ref-hudson-2018)]. Go is a value-oriented language: struct fields are embedded
directly and interior pointers (pointers into the middle of an object) are common, so the collector
must be able to find an object's start address efficiently from an interior pointer. Size-segregated
spans provide this, because all objects in a span have the same size, and rounding an address down
gives the start of its object. Second, the team's earlier experience with TCMalloc, Hoard and
Intel's scalable allocator showed that fragmentation in non-moving allocators is not a serious
problem. Finally, Go must interoperate directly with C and C++ code, and if objects do not move,
there is no need to implement pinning or add an indirection layer for objects passed to C. The
fragmentation that non-moving brings is bounded by the allocator's size classes: objects of one size
class are laid out at equal sizes in a span, so external fragmentation becomes bounded rounding and
tail waste, analyzed in [12.1.3](https://golang.design/under-the-hood/en/part4memory/ch12alloc/basic/).

### 13.1.3 The Tricolor Abstraction

Marking concurrently with the mutator requires a way to describe the state of a half-finished mark.
Dijkstra et al. proposed the **tricolor abstraction** for this
[[Dijkstra et al., 1978](#basic-ref-dijkstra-1978)], which assigns each object one of three colors from
the collector's point of view:

- White: objects the collector has not yet visited. All objects are white when marking starts, and
  any object still white when marking ends is unreachable, hence garbage.
- Grey: objects that have been visited but whose pointers have not all been scanned, so they may
  still point to white objects.
- Black: objects that have been visited and whose pointers have all been scanned.

Marking starts by shading the roots grey and then repeats one action: take a grey object, shade the
white objects it references grey, and turn it black, until no grey objects remain. The grey objects
form the boundary between the black and white regions, and marking is the process of this boundary
advancing; when it disappears, every reachable object is black.

<iframe src="/reposts/0281/en-basic-1.html" title="Flowchart" loading="lazy" style="display:block;width:100%;height:280px;border:0"></iframe>

The interactive figure below demonstrates the process: the roots are shaded grey first, the grey
frontier keeps turning white neighbors grey and itself black until the grey set is empty, and the
sweep phase then reclaims the objects that are still white. Readers can step through it and watch
the frontier advance.

<iframe src="/reposts/0281/en-basic-2.html" title="Tricolor marking" loading="lazy" style="display:block;width:100%;height:280px;border:0"></iframe>

Colors only describe marking progress; objects have no color field. In Go, color is determined
jointly by the mark bit and the work queue. The comment in `mgcwork.go` reads
[[Go Authors, 2026b](#basic-ref-go-authors-2026b)]:

```go
// For objects in workbufs, a grey object is one that is marked and
// on a work queue. A black object is marked and not on a work queue.
//
// For objects in the span queue, a grey object is one that is marked
// and has an unset scan bit. A black object is marked and has its scan
// bit set. (Green Tea GC only.)

```

A white object is one that is not marked. The span queue in the second paragraph belongs to the
Green Tea collector, enabled by default in Go 1.26, which queues spans rather than individual
objects for scanning; see [13.11](https://golang.design/under-the-hood/en/part4memory/ch13gc/greentea/).

### 13.1.4 Concurrent Marking and the Tricolor Invariants

If all mutators are paused during marking, collection is one atomic step from the user program's
point of view, and correctness needs no argument, but the pause grows linearly with the heap.
Shortening it requires marking to run concurrently with the mutator, which immediately raises a
correctness problem. Suppose that halfway through marking, the mutator writes a pointer to a white
object C into a black object A, and then deletes the pointer from a grey object B to C:

<iframe src="/reposts/0281/en-basic-3.html" title="Flowchart" loading="lazy" style="display:block;width:100%;height:280px;border:0"></iframe>

A black object is not scanned again and B no longer points to C, so although C is still reachable
through A, it is never shaded grey. It is still white when marking ends, it is reclaimed as garbage,
and the program then accesses freed memory through A. This error needs two conditions to hold
together: the mutator writes a pointer to a white object into a black object, and every path from
any grey object to that object through white objects has been destroyed. Breaking either condition
is enough to avoid missing a reachable object.

Corresponding to these two conditions are two **tricolor invariants**. The strong tricolor invariant
requires that no black object points to a white object, which rules out the first condition. The
weak tricolor invariant allows black objects to point to white objects but requires that such a
white object be protected by a grey object, that is, reachable from some grey object through a chain
of white objects, which rules out the second condition [[Pirinen, 1998](#basic-ref-pirinen-1998)]
[[Clements and Hudson, 2016](#basic-ref-clements-hudson-2016)]. The means of maintaining an invariant is
the write barrier: the compiler inserts a small piece of code at pointer writes that does the
necessary shading when the write happens. Different write barriers maintain different invariants;
the hybrid write barrier used since Go 1.8 maintains the weak invariant, described in
[13.2](https://golang.design/under-the-hood/en/part4memory/ch13gc/barrier/).

The write barrier is enabled only when needed. The runtime function that sets the collection phase
also decides whether the barrier is on [[Go Authors, 2026a](#basic-ref-go-authors-2026a)]:

```go
func setGCPhase(x uint32) {
	atomic.Store(&gcphase, x)
	writeBarrier.enabled = gcphase == _GCmark || gcphase == _GCmarktermination
}

```

The write barrier is on only during the mark and mark termination phases; the rest of the time, a
pointer write only checks one global flag, which is cheap.

### 13.1.5 The Course of One Collection Cycle

The comment at the top of `mgc.go` divides one collection cycle into four phases
[[Go Authors, 2026a](#basic-ref-go-authors-2026a)]. The diagram below summarizes them and the sections of
this chapter that cover each:

<iframe src="/reposts/0281/en-basic-4.html" title="Flowchart" loading="lazy" style="display:block;width:100%;height:280px;border:0"></iframe>

When a cycle begins, the runtime first pauses all goroutines, an operation called **stop-the-world**
(STW). During this brief pause the runtime finishes the sweeping left over from the previous cycle,
turns on the write barrier and enqueues the root-marking jobs. The mutator then resumes, and marking
is done jointly by background mark workers and mark assists at allocation time, with newly allocated
objects colored black directly. Once the grey objects are exhausted, a second stop-the-world enters
mark termination, which finishes up and turns the write barrier off before moving on to the sweep
phase. Sweeping runs concurrently with the mutator, performed both by background sweeper goroutines
and by goroutines that allocate memory when needed. When the heap again grows to the goal set by the
pacer, the next cycle begins; the pacer's design dates from Go 1.5
[[Clements, 2015](#basic-ref-clements-2015)] and is covered in [13.3](https://golang.design/under-the-hood/en/part4memory/ch13gc/pacing/).

These phases can be observed directly. With `GODEBUG=gctrace=1`, the runtime prints a one-line
summary to standard error at the end of every cycle; the runtime documentation notes that this
format may change [[Go Authors, 2026c](#basic-ref-go-authors-2026c)]. The following program allocates
50000 objects of about 1 KiB and keeps one tenth of them:

```go {run=true env="GODEBUG=gctrace=1"}
package main

import "fmt"

type item struct {
	next *item
	buf  [1 << 10]byte
}

func main() {
	var keep *item
	for i := 0; i < 50000; i++ {
		it := &item{}
		if i%10 == 0 { // keep one tenth; the rest become garbage
			it.next = keep
			keep = it
		}
	}
	n := 0
	for p := keep; p != nil; p = p.next {
		n++
	}
	fmt.Println("live objects:", n)
}

```

Run on an Apple M5 Pro, the first part of the summaries for cycles 7 to 9 reads:

```shell
$ GODEBUG=gctrace=1 ./gcdemo 2>&1 | sed -n 7,9p | cut -d, -f1
gc 7 @0.004s 5%: 0.032+0.23+0.005 ms clock
gc 8 @0.004s 5%: 0.038+0.26+0.018 ms clock
gc 9 @0.005s 5%: 0.051+0.48+0.007 ms clock

```

`gc 7` is the cycle number, `@0.004s` is the time elapsed since program start, and `5%` is the
fraction of time spent in collection since the start. The three numbers joined by plus signs are the
wall-clock times of sweep termination, concurrent mark and mark termination, in that order. The two
stop-the-world pauses each take between a few microseconds and a few tens of microseconds, while
marking, which takes about ten times as long, runs concurrently with the program. The remaining
fields of the summary record heap sizes and goals, and are explained in [13.3](https://golang.design/under-the-hood/en/part4memory/ch13gc/pacing/).

### 13.1.6 Go's Trade-offs and Position

Go's collector directly inherits the theoretical lineage above. The comment in `mgc.go` traces its
ideas to the on-the-fly algorithm of Dijkstra et al., and notes that a proof that these steps are
complete, correct and terminating is in Hudson and Moss's 2003 paper
[[Hudson and Moss, 2003](#basic-ref-hudson-moss-2003)]; for general knowledge of garbage collection it
recommends Jones et al.'s *The Garbage Collection Handbook* as a starting point
[[Jones et al., 2023](#basic-ref-jones-2023)]. Go 1.5 first implemented concurrent marking, and Go 1.8
used the hybrid write barrier to remove the need to rescan stacks at mark termination; the full
history is in [13.12](https://golang.design/under-the-hood/en/part4memory/ch13gc/history/).

The objective function behind these choices is latency. When Go 1.5 shipped, Hudson wrote that Go's
collector is a tricolor concurrent mark-sweep collector, a deliberate departure from
most "enterprise" collectors of the day; it was designed to prioritize low latency, offers only one
tuning knob, `GOGC`, and Go 1.5's GC pauses were already well under the 10 ms target set a year
earlier [[Hudson, 2015](#basic-ref-hudson-2015)]. In his 2018 talk Hudson explained why latency matters so
much: for a session of 100 requests, even if 99% of GC pauses are under 10 ms, only about 37% of
users see no longer pause during the whole session, so what really has to be constrained is the
99.99th percentile latency. The same talk set the new 2018 goal: each collection cycle pauses for no
more than 500 microseconds [[Hudson, 2018](#basic-ref-hudson-2018)].

Mainstream Java virtual machines mostly use moving, generational collectors, which rely on moving
objects to eliminate fragmentation and on the generational hypothesis to concentrate effort on young
objects. Go's reason for not being generational also comes from its language. In Hudson's account,
it is not that the generational hypothesis fails in Go; rather, young objects tend to be born on the
stack and die on the stack: escape analysis ([15.5](https://golang.design/under-the-hood/en/part5toolchain/ch15compile/escape/))
allocates many short-lived objects on the stack, where they are freed when the function returns and
never enter the heap, so generational collection has far less to contribute than in other managed
languages [[Hudson, 2018](#basic-ref-hudson-2018)]. The Go team tried a request-oriented collector and a
non-moving generational collector; both were abandoned because of the cost of an always-on write
barrier, see [13.8](https://golang.design/under-the-hood/en/part4memory/ch13gc/generational/) and [13.9](https://golang.design/under-the-hood/en/part4memory/ch13gc/roc/).

### 13.1.7 Summary

The collector approximates liveness with reachability: starting from the roots it finds all
reachable objects, and the rest is garbage. Mark-sweep does this in two steps; on top of it Go
chooses neither to move objects nor to make the heap generational, limits fragmentation with size
classes, and relies on escape analysis to handle young objects. The tricolor abstraction describes
the intermediate state of concurrent marking, the tricolor invariants give the condition under which
concurrent mutator and collector do not miss reachable objects, and the write barrier maintains that
condition when the mutator modifies pointers. The remaining sections of this chapter cover the write
barrier ([13.2](https://golang.design/under-the-hood/en/part4memory/ch13gc/barrier/)), triggering and pacing ([13.3](https://golang.design/under-the-hood/en/part4memory/ch13gc/pacing/)), marking
([13.4](https://golang.design/under-the-hood/en/part4memory/ch13gc/mark/)), sweeping ([13.5](https://golang.design/under-the-hood/en/part4memory/ch13gc/sweep/)) and mark termination ([13.6](https://golang.design/under-the-hood/en/part4memory/ch13gc/termination/)).

### Further Reading

- <a id="basic-ref-clements-2015"></a>[Clements, 2015] Austin Clements. *Go 1.5 concurrent garbage
  collector pacing.* Go design document, 2015. https://go.dev/s/go15gcpacing
- <a id="basic-ref-clements-2019"></a>[Clements, 2019] Austin Clements. runtime: scan stacks
  conservatively at async safe points. Go commit d16ec13756, 2019. https://go.dev/cl/201761 Shipped
  with Go 1.14.
- <a id="basic-ref-clements-hudson-2016"></a>[Clements and Hudson, 2016] Austin Clements, Rick Hudson.
  *Proposal: Eliminate STW stack re-scanning.* Go design document, 2016.
  https://go.dev/design/17503-eliminate-rescan The design document of the hybrid write barrier,
  which states the strong and weak tricolor invariants.
- <a id="basic-ref-dijkstra-1978"></a>[Dijkstra et al., 1978] Edsger W. Dijkstra, Leslie Lamport, A. J.
  Martin, C. S. Scholten, E. F. M. Steffens. "On-the-Fly Garbage Collection: An Exercise in
  Cooperation." *Communications of the ACM*, 21(11), 1978, 966-975.
  https://doi.org/10.1145/359642.359655 The foundation of tricolor marking and concurrent GC.
- <a id="basic-ref-go-authors-2013"></a>[Go Authors, 2013] The Go Authors. *Go 1.1 Release Notes.* 2013.
  https://go.dev/doc/go1.1
- <a id="basic-ref-go-authors-2014a"></a>[Go Authors, 2014a] The Go Authors. *Go 1.3 Release Notes.* 2014.
  https://go.dev/doc/go1.3
- <a id="basic-ref-go-authors-2014b"></a>[Go Authors, 2014b] The Go Authors. *Go 1.4 Release Notes.* 2014.
  https://go.dev/doc/go1.4
- <a id="basic-ref-go-authors-2026a"></a>[Go Authors, 2026a] The Go Authors. src/runtime/mgc.go (the GC
  overview comment, including the phases and the intellectual lineage). Go 1.26 source.
  https://github.com/golang/go/blob/release-branch.go1.26/src/runtime/mgc.go
- <a id="basic-ref-go-authors-2026b"></a>[Go Authors, 2026b] The Go Authors.
  src/runtime/mgcmark.go (`markroot`, `scanframeworker`), src/runtime/mgcwork.go. Go 1.26 source.
  https://github.com/golang/go/tree/release-branch.go1.26/src/runtime
- <a id="basic-ref-go-authors-2026c"></a>[Go Authors, 2026c] The Go Authors.
  src/runtime/extern.go (the output format of `GODEBUG=gctrace=1`). Go 1.26 source.
  https://github.com/golang/go/blob/release-branch.go1.26/src/runtime/extern.go
- <a id="basic-ref-hudson-2015"></a>[Hudson, 2015] Richard Hudson. "Go GC: Prioritizing low latency and
  simplicity." *The Go Blog*, 2015. https://go.dev/blog/go15gc
  Go's design orientation toward low-latency concurrent collection.
- <a id="basic-ref-hudson-2018"></a>[Hudson, 2018] Rick Hudson. "Getting to Go: The Journey of Go's
  Garbage Collector." *The Go Blog*, 2018. https://go.dev/blog/ismmkeynote The transcript of the
  ISMM 2018 keynote, reviewing the design choices of Go's collector and the attempts that failed.
- <a id="basic-ref-hudson-moss-2003"></a>[Hudson and Moss, 2003] Richard L. Hudson, J. Eliot B.
  Moss. "Sapphire: Copying Garbage Collection without Stopping the World." *Concurrency and
  Computation: Practice and Experience*, 15(3-5), 2003, 223-261. https://doi.org/10.1002/cpe.712 The
  proof that the concurrent collector is complete, correct and terminating.
- <a id="basic-ref-jones-2023"></a>[Jones et al., 2023] Richard Jones, Antony Hosking, Eliot Moss. *The
  Garbage Collection Handbook: The Art of Automatic Memory Management.* 2nd ed., CRC Press, 2023.
- <a id="basic-ref-mccarthy-1960"></a>[McCarthy, 1960] John McCarthy. "Recursive Functions of Symbolic
  Expressions and Their Computation by Machine, Part I." *Communications of the ACM*, 3(4), 1960,
  184-195. https://doi.org/10.1145/367177.367199 The origin of mark-sweep.
- <a id="basic-ref-pirinen-1998"></a>[Pirinen, 1998] Pekka P. Pirinen. "Barrier Techniques for Incremental
  Tracing." *Proceedings of the International Symposium on Memory Management (ISMM)*, 1998, 20-25.
  https://doi.org/10.1145/286860.286863
- This book: [12.1 Design Principles](https://golang.design/under-the-hood/en/part4memory/ch12alloc/basic/),
  [12.2 Components](https://golang.design/under-the-hood/en/part4memory/ch12alloc/component/), [13.2 Write Barrier Techniques](https://golang.design/under-the-hood/en/part4memory/ch13gc/barrier/).


## 13.2 Write Barrier Techniques

[13.1.4](https://golang.design/under-the-hood/en/part4memory/ch13gc/basic/) described the risk of concurrent marking: if the mutator writes a pointer to a
white object into a black object and at the same time destroys every path from a grey object to it,
the collector misses an object that is still reachable. The **write barrier** is the means of
preventing this: the compiler inserts a small piece of code at pointer writes that may point into
the heap, and the code tells the collector what it needs to know when the write happens. This
section first introduces the two classic kinds of write barrier and the cost of each, then the
hybrid write barrier used since Go 1.8, and finally its implementation in the compiler and the
runtime.

The write barrier here is a garbage-collection concept: a piece of software logic executed by the
mutator. It is not the same thing as the memory barrier at the processor level, which constrains the
order of memory accesses (see [11.9](https://golang.design/under-the-hood/en/part3concurrency/ch11sync/mem/)). The two meet at one
point in Go's implementation, mentioned in 13.2.4.

### 13.2.1 Two Kinds of Write Barrier

Missing an object requires two conditions to hold together: the mutator writes a pointer to a white
object into a black object, and the original path from a grey object to that white object is
destroyed before the collector can see it [[Wilson, 1992](#barrier-ref-wilson-1992)]. A pointer write
`*slot = ptr` involves two pointers: the new value `ptr` being written and the old value `*slot`
being overwritten. A write barrier can watch either one, which gives two kinds of barrier, each
ruling out one condition.

An insertion barrier watches the new value, and is also called an incremental-update barrier. Before
the write it shades the object that the new value points to, which ensures that after the write no
black object points to a white object. This rules out the first condition and maintains the strong
tricolor invariant. The idea comes from Dijkstra et al.
[[Dijkstra et al., 1978](#barrier-ref-dijkstra-1978)], and what Go 1.7 used was a coarsened Dijkstra barrier
that does not check the color of the object holding `slot` and always shades
[[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)]:

```go
// Dijkstra insertion barrier (pseudocode)
writePointer(slot, ptr):
	shade(ptr)
	*slot = ptr

```

A deletion barrier watches the old value, and is also called a snapshot-at-the-beginning barrier. It
shades the old value before it is overwritten, so whenever a path to a white object is destroyed,
the collector is given another path, and the second condition cannot arise; it maintains the weak
tricolor invariant. Its best-known form is due to Yuasa [[Yuasa, 1990](#barrier-ref-yuasa-1990)]:

```go
// Yuasa deletion barrier (pseudocode)
writePointer(slot, ptr):
	shade(*slot)
	*slot = ptr

```

The name snapshot-at-the-beginning describes its effect: objects reachable when marking starts are
not reclaimed in this cycle, even if they become unreachable during marking. Objects retained this
way, reclaimable only in the next cycle, are called floating garbage. Insertion barriers also
produce floating garbage, because a newly shaded value may be overwritten right afterwards.

Both kinds of barrier only shade white objects, so an object's color changes monotonically from
white to grey to black, and the total marking work is bounded by the size of the heap. Steele's
barrier does the opposite: it turns black objects back to grey, so the same object may be scanned
repeatedly [[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)]. Pirinen classified the various
barriers systematically by the color of the mutator [[Pirinen, 1998](#barrier-ref-pirinen-1998)].

The color of the mutator refers to the state, in the collector's eyes, of its roots, mainly
goroutine stacks. A mutator whose stacks have been scanned and which the collector no longer needs
to revisit is black; a mutator whose stacks have not been scanned, or which may again hold white
pointers after scanning and need to be rescanned, is grey. A grey mutator means its stacks must be
rescanned before marking ends.

### 13.2.2 The Cost of the Two Barriers in Go

For Go, the crux is the stack. Pointer writes on goroutine stacks are extremely frequent, and
executing a write barrier on every stack write would be too expensive, so both kinds of barrier need
special treatment of stacks, and each treatment comes with a stop-the-world.

Go 1.5 through 1.7 used an insertion barrier [[Hudson, 2015](#barrier-ref-hudson-2015)] and set no barrier
on stack writes. The cost is that stacks can only be in a "permagrey" state: a stack scanned at the
start of collection stays black only until its goroutine runs again, after which it may hold
pointers to white objects and must be treated as grey. Before marking ends, the collector has to
rescan all grey stacks with the world stopped. The design document points out that in programs with
many goroutines this rescan can take tens or even hundreds of milliseconds, and it was the last
unbounded pause source in Go 1.7 that scaled with program size
[[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)].

A deletion barrier can keep scanned stacks black, but stack writes again have no barrier, and the
snapshot at the beginning must include all stacks, so it requires stopping the world at the start of
marking to scan or copy all stacks at once. When Yuasa proposed the algorithm, it targeted a system
with a single thread and small stacks; Go programs often have tens of thousands of stacks, and
handling them with the world stopped is just as expensive. Requiring all stacks to be scanned before
any heap object can be scanned would instead create a parallelism bottleneck between stack scanning
and heap scanning. The design document also cites Pirinen's conclusion: for a black mutator, every
barrier except the Yuasa barrier needs a read barrier, and pointer reads are more than an order of
magnitude more frequent than writes, which is unacceptable for performance
[[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)].

### 13.2.3 The Hybrid Write Barrier

Go 1.8 combined the two kinds of barrier into the **hybrid write barrier**
[[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)]. The comment at the top of `mbarrier.go`
first explains that it combines a Yuasa-style deletion barrier, which shades the overwritten object,
with a Dijkstra-style insertion barrier, which shades the object being written, where the insertion
part is needed only when the caller's stack is grey; it then gives pseudocode and explains how the
two shades and the condition together prevent the mutator from hiding objects
[[Go Authors, 2026a](#barrier-ref-go-authors-2026a)]:

```go
//     writePointer(slot, ptr):
//         shade(*slot)
//         if current stack is grey:
//             shade(ptr)
//         *slot = ptr
//
// ...
//
// The two shades and the condition work together to prevent a mutator
// from hiding an object from the garbage collector:
//
// 1. shade(*slot) prevents a mutator from hiding an object by moving
// the sole pointer to it from the heap to its stack. If it attempts
// to unlink an object from the heap, this will shade it.
//
// 2. shade(ptr) prevents a mutator from hiding an object by moving
// the sole pointer to it from its stack into a black object in the
// heap. If it attempts to install the pointer into a black object,
// this will shade it.
//
// 3. Once a goroutine's stack is black, the shade(ptr) becomes
// unnecessary. shade(ptr) prevents hiding an object by moving it from
// the stack to the heap, but this requires first having a pointer
// hidden on the stack. Immediately after a stack is scanned, it only
// points to shaded objects, so it's not hiding anything, and the
// shade(*slot) prevents it from hiding any other pointers on its
// stack.

```

A mutator can hide an object in only two ways: by moving the sole pointer to it from the heap to a
stack, or from a stack into a black object in the heap. The deletion part `shade(*slot)` blocks the
former, because unlinking a pointer from the heap means overwriting it, and the overwritten object
is shaded at once; the insertion part `shade(ptr)` blocks the latter. The third point explains why
the insertion part is needed only when the stack is grey: to move an object from a stack into the
heap, it must first be hidden on the stack, and a freshly scanned stack points only to shaded
objects, while the deletion part prevents it from hiding new pointers taken from the heap
afterwards.

The interactive figure below acts out the two routes. In both scenarios stacks are scanned one at a
time during marking and never rescanned, and stack writes have no barrier, as in Go since 1.8. Step
through each scenario and compare no barrier with the three barriers: the insertion barrier and the
deletion barrier each block only one route, and only the hybrid barrier loses nothing in both. The
figure shades both values unconditionally, as Go does (13.2.4); the conditional version gives the
same results in these two scenarios.

<iframe src="/reposts/0281/en-barrier-1.html" title="Write barriers" loading="lazy" style="display:block;width:100%;height:280px;border:0"></iframe>

This yields the most important property of the hybrid write barrier: once a stack has been scanned
and turned black, it stays black and never needs to be rescanned. Each goroutine's stack can be
scanned concurrently one at a time after marking starts, pausing only the goroutine being scanned,
and mark termination no longer has to stop the world to rescan stacks. The hybrid barrier maintains
the weak tricolor invariant: a scanned black stack may hold pointers to white objects, but such a
white object is always protected by a grey object. The design document also notes that the barrier
requires newly allocated objects to be black, which Go already did; it is equivalent to the "double
write barrier" of the Metronome collector used in IBM's real-time Java, an incremental rather than
concurrent collector that likewise has to keep stop-the-world time strictly within a small bound
[[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)]
[[Auerbach et al., 2007](#barrier-ref-auerbach-2007)].

The effect was dramatic. In the commit that disables stack rescanning, Clements reported that with
GOMAXPROCS=12, not counting the time needed to stop the world itself, the worst-case mark
termination stayed consistently under 100 microseconds; in a benchmark built to create a large
number of dirty stacks, the 95th percentile stop-the-world time with 500,000 dirty stacks fell from
150 milliseconds to 195 microseconds, nearly three orders of magnitude
[[Clements, 2016b](#barrier-ref-clements-2016b)]. The Go 1.8 release notes state that GC pauses are
typically under 100 microseconds and often as low as 10 microseconds
[[Go Authors, 2017](#barrier-ref-go-authors-2017)].

### 13.2.4 Go's Implementation: the Unconditional Hybrid Barrier

The hybrid barrier Go actually implements drops the condition "the current stack is grey" and always
shades both the old and the new value. Clements explained the reason in the commit that implemented
it: channel operations copy data directly between the stacks of two goroutines, so the barrier would
have to check the colors of both the source and destination stacks, and at the time there was no way
to pass that information to the write barrier [[Clements, 2016a](#barrier-ref-clements-2016a)]. The design
document also discusses this unconditional variant: its correctness is easier to argue, because the
heap never contains a pointer from a black object to a white object; the price is an overhead about
twice that of the conditional version for most of the mark phase
[[Clements and Hudson, 2016](#barrier-ref-clements-hudson-2016)]. Through Go 1.26 the barrier is still
unconditional, and a TODO remains in `wbBufFlush1` contemplating skipping the new value when the
stack has already been scanned.

`mbarrier.go` also contains a note about memory ordering, concerning another condition: both kinds
of barrier could in principle run only when the object holding `slot` is black. Imagine the mutator
first writes `slot` and then reads the mark bit of the object holding `slot`, while a collector
thread first sets that mark bit and then reads `slot`. Without an expensive memory barrier between
the write and the read on each thread, on most hardware including 386 and amd64, both can read the
old value: the mutator thinks the object is still white and skips the barrier, and the collector
does not see the newly written pointer. This is exactly the reordering that Peterson's and Dekker's
mutual exclusion algorithms must avoid. Go prefers to shade unconditionally rather than pay for a
memory barrier on every pointer write [[Go Authors, 2026a](#barrier-ref-go-authors-2026a)]. This is the
meeting point of write barriers and memory barriers mentioned at the start of this section.

#### Barriers Inserted by the Compiler

The write barrier is inserted by the compiler in the `writebarrier` pass of SSA. The comment of that
pass describes the shape of the generated code [[Go Authors, 2026b](#barrier-ref-go-authors-2026b)]:

```go
// writebarrier pass inserts write barriers for store ops (Store, Move, Zero)
// when necessary (the condition above). It rewrites store ops to branches
// and runtime calls, like
//
//	if writeBarrier.enabled {
//		buf := gcWriteBarrier2()	// Not a regular Go call
//		buf[0] = val
//		buf[1] = *ptr
//	}
//	*ptr = val

```

`writeBarrier.enabled` is true only during the mark and mark termination phases
([13.1.4](https://golang.design/under-the-hood/en/part4memory/ch13gc/basic/)); the rest of the time, the extra cost of a pointer write is one load and one
conditional branch. When the barrier is on, `gcWriteBarrier2` reserves two slots in the current P's
write barrier buffer and returns their address; the generated code stores the new and old values
there in turn, and only then performs the actual write. The following function writes a pointer into
a struct field:

```go
package wb

type T struct{ p *int }

func set(t *T, v *int) {
	t.p = v
}

```

Use `-gcflags=-S` to look at the instructions generated for line 6 on amd64:

```shell
$ GOARCH=amd64 go build -gcflags=-S . 2>&1 | grep 'wb.go:6)' | grep -v PCDATA | sed 's/.*)\t//'
TESTB	AL, (AX)
CMPL	runtime.writeBarrier(SB), $0
JEQ	36
MOVQ	(AX), CX
CALL	runtime.gcWriteBarrier2(SB)
MOVQ	BX, (R11)
MOVQ	CX, 8(R11)
MOVQ	BX, (AX)

```

`t` is in `AX` and `v` in `BX`. The first instruction probes whether `t` is a nil pointer with a
read. When `writeBarrier` is zero, control jumps straight to the last instruction, which performs
the write; otherwise the old value `t.p` is first loaded into `CX`, `gcWriteBarrier2` is called to
obtain the buffer address `R11`, the new and old values are stored into the buffer, and then the
write is done. This is exactly the shape described in the comment above.

The compiler inserts a barrier only when necessary. A write whose target is an address in the
current stack frame needs no barrier; if the target is known to be freshly allocated, still-zero
memory, the old value need not be recorded; if the value written is nil or the address of a global,
it cannot point into the heap, and the new value need not be recorded. The barrier is elided
entirely only when neither the new nor the old value needs recording
[[Go Authors, 2026b](#barrier-ref-go-authors-2026b)]. But if a pointer to the stack is passed to a callee,
writes through it still carry a barrier, because the compiler cannot be sure it does not point into
the heap. Writes to globals also need a barrier: `mbarrier.go` explains that many collectors ignore
writes to globals and instead rescan the global area at mark termination, but that increases the
pause, so Go executes the barrier on global writes too, to avoid rescanning at mark termination
[[Go Authors, 2026a](#barrier-ref-go-authors-2026a)]. When memory containing pointers is copied or zeroed in
bulk, as in `typedmemmove` and `wbZero`, the runtime uses `bulkBarrierPreWrite` to handle all the
pointer slots at once.

#### The Write Barrier Buffer

Shading is not done immediately on the barrier's fast path. Since Go 1.10, the barrier only stores
pointers into a per-P private buffer `wbBuf`, which has 512 slots, and calls `wbBufFlush` to process
them in bulk only when it fills up [[Go Authors, 2026c](#barrier-ref-go-authors-2026c)]. The fast path is
written in assembly and does not clobber any general-purpose register, which avoids the
register-saving overhead of an ordinary Go function call; the slow path saves all registers and does
not allow any safe point that could observe this stack frame. In the commit that introduced the
buffer, Clements reported that the average cost of the write barrier fell to about a quarter of its
former level [[Clements, 2017](#barrier-ref-clements-2017)]. Before that, a group of writes to several
pointer fields of the same type already shared one branch, but each pointer still called the barrier
once; Go 1.21 changed this so that the barrier call returns space in the buffer and the generated
code stores the pointers itself, with one call able to reserve space for up to 8 pointers
[[Randall, 2022](#barrier-ref-randall-2022)]. The `gcWriteBarrier2` in the assembly above reserves space for
two pointers.

When the buffer is flushed, `wbBufFlush1` processes the pointers in it one by one: it skips values
that obviously do not point into the heap, such as nil, finds the object each pointer belongs to,
and sets its mark bit if it is not yet marked; an object that contains no pointers is black once
marked, and any other object is put on the collector's work queue and becomes grey. Under the Green
Tea collector, small objects suited to span-based scanning instead enqueue their span
([13.11](https://golang.design/under-the-hood/en/part4memory/ch13gc/greentea/)).

<iframe src="/reposts/0281/en-barrier-2.html" title="Flowchart" loading="lazy" style="display:block;width:100%;height:280px;border:0"></iframe>

### 13.2.5 Summary

The write barrier maintains the tricolor invariants when the mutator modifies pointers. The
insertion barrier maintains the strong invariant and the deletion barrier the weak one; in Go the
former requires stopping the world at mark termination to rescan stacks, and the latter requires
stopping the world at the start of marking to scan all stacks. The hybrid write barrier of Go 1.8
combines the two so that scanned stacks stay black forever, eliminating stack rescanning, the
largest source of pauses. The actual implementation shades both the new and the old value
unconditionally, which simplifies cross-stack writes such as channel operations; its overhead is
kept down by the compiler's on-demand insertion, the global switch that is on only during marking,
and the per-P write barrier buffer.

### Further Reading

- <a id="barrier-ref-auerbach-2007"></a>[Auerbach et al., 2007] Joshua Auerbach, David F. Bacon, Bob
  Blainey, Perry Cheng, Michael Dawson, Mike Fulton, David Grove, Darren Hart, Mark
  Stoodley. "Design and Implementation of a Comprehensive Real-Time Java Virtual
  Machine." *EMSOFT '07*, 2007, 249-258. https://doi.org/10.1145/1289927.1289967
- <a id="barrier-ref-clements-2016a"></a>[Clements, 2016a] Austin Clements. runtime: implement unconditional
  hybrid barrier. Go commit 5380b22991, 2016. https://go.dev/cl/31765
  Shipped with Go 1.8.
- <a id="barrier-ref-clements-2016b"></a>[Clements, 2016b] Austin Clements. runtime: disable stack
  rescanning by default. Go commit bd640c882a, 2016. https://go.dev/cl/31766 Shipped with Go 1.8.
- <a id="barrier-ref-clements-2017"></a>[Clements, 2017] Austin Clements. runtime: buffered write barrier
  implementation. Go commit e9079a69f3, 2017. https://go.dev/cl/73711
  Shipped with Go 1.10.
- <a id="barrier-ref-clements-hudson-2016"></a>[Clements and Hudson, 2016] Austin Clements, Rick Hudson.
  *Proposal: Eliminate STW stack re-scanning.* Go design document, golang/go#17503, 2016.
  https://github.com/golang/proposal/blob/master/design/17503-eliminate-rescan The design and
  correctness proof of the hybrid barrier, the primary source for this section's main line.
- <a id="barrier-ref-dijkstra-1978"></a>[Dijkstra et al., 1978] Edsger W. Dijkstra, Leslie Lamport, A. J.
  Martin, C. S. Scholten, E. F. M. Steffens. "On-the-Fly Garbage Collection: An Exercise in
  Cooperation." *Communications of the ACM*, 21(11), 1978, 966-975.
  https://doi.org/10.1145/359642.359655 The foundation of the insertion barrier and tricolor
  marking.
- <a id="barrier-ref-go-authors-2017"></a>[Go Authors, 2017] The Go Authors. *Go 1.8 Release Notes.* 2017.
  https://go.dev/doc/go1.8
- <a id="barrier-ref-go-authors-2026a"></a>[Go Authors, 2026a] The Go Authors. src/runtime/mbarrier.go,
  src/runtime/mwbbuf.go, src/runtime/mgc.go (the hybrid barrier implementation, batching in the
  buffer, and the `writeBarrier.enabled` / `gcphase` gate). Go 1.26 source.
  https://github.com/golang/go/tree/release-branch.go1.26/src/runtime
- <a id="barrier-ref-go-authors-2026b"></a>[Go Authors, 2026b] The Go Authors.
  src/cmd/compile/internal/ssa/writebarrier.go. Go 1.26 source.
  https://github.com/golang/go/blob/release-branch.go1.26/src/cmd/compile/internal/ssa/writebarrier.go
- <a id="barrier-ref-go-authors-2026c"></a>[Go Authors, 2026c] The Go Authors. src/runtime/mwbbuf.go,
  src/runtime/asm_amd64.s (`wbBuf`, `gcWriteBarrier`). Go 1.26 source.
  https://github.com/golang/go/tree/release-branch.go1.26/src/runtime
- <a id="barrier-ref-hudson-2015"></a>[Hudson, 2015] Richard Hudson. "Go GC: Prioritizing low latency and
  simplicity." *The Go Blog*, 2015. https://go.dev/blog/go15gc
  The Go 1.5 collector uses a Dijkstra-style insertion barrier.
- <a id="barrier-ref-pirinen-1998"></a>[Pirinen, 1998] Pekka P. Pirinen. "Barrier Techniques for Incremental
  Tracing." *Proceedings of the International Symposium on Memory Management (ISMM)*, 1998, 20-25.
  https://doi.org/10.1145/286860.286863
  A classification framework for the basic actions of barriers.
- <a id="barrier-ref-randall-2022"></a>[Randall, 2022] Keith Randall. cmd/compile: batch write barrier
  calls. Go commit 21d82e6ac8, 2022. https://go.dev/cl/447781 Shipped with Go 1.21.
- <a id="barrier-ref-wilson-1992"></a>[Wilson, 1992] Paul R. Wilson. "Uniprocessor Garbage Collection
  Techniques." *International Workshop on Memory Management (IWMM)*, LNCS 637, 1992, 1-42.
  https://doi.org/10.1007/BFb0017182 A survey of the two conditions for missing an object, tricolor
  invariance, incremental update and snapshot-at-the-beginning.
- <a id="barrier-ref-yuasa-1990"></a>[Yuasa, 1990] Taiichi Yuasa. "Real-Time Garbage Collection on
  General-Purpose Machines." *Journal of Systems and Software*, 11(3), 1990, 181-198.
  https://doi.org/10.1016/0164-1212(90)90084-Y The original paper on the deletion barrier /
  snapshot-at-the-beginning.
- This book: [13.1 The Basic Idea of Garbage Collection](https://golang.design/under-the-hood/en/part4memory/ch13gc/basic/),
  [13.6 Mark Termination Phase](https://golang.design/under-the-hood/en/part4memory/ch13gc/termination/),
  [11.9 Memory Consistency Models](https://golang.design/under-the-hood/en/part3concurrency/ch11sync/mem/).
