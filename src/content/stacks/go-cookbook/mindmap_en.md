# **Go Cookbook**

## Different Ways to Read the Same Input

### Stream Interfaces and Sources
- An `io.Reader` lets one parser accept files or in-memory data
- `io.Copy` connects streams and reports bytes transferred and any error

### Headers, Delimiters, and Filtering
- Set `Comma` before reading the header to locate columns
- `ReadAll` retains the table while successive `Read` calls allow immediate filtering
- Flush the `CSV` writer and check for errors after writing records

### Object Streams and Field Types
- Decode known `JSON` fields into structs and dynamic keys into maps
- Check dynamic values at use sites and call `Decode` for each successive object

### Binary Round Trips
- Round-trip a record through `gob` and compare the field values
- A **custom layout** requires agreement on field order, width, and endianness

## Choosing Containers by the Next Access

### Order and Membership
- Queues return the oldest item and stacks the newest
- The second `map` lookup result distinguishes absence from a zero value
- Synchronize access when goroutines share a map with writers

### From Heaps to Shortest Paths
- A **min-heap** places the nearest candidate at its root
- With nonnegative weights, `Dijkstra` settles the nearest vertex at each step
- A shorter route through that vertex changes its neighbor’s distance and priority

## Representations in Applications

### Different Representations of One Instant
- Changing time zones preserves the instant while changing local clock readings
- Use a reference time layout to specify the display format in `Time.Format`

### Image Coordinates and Pixels
- Flip an image vertically by swapping rows equidistant from opposite edges
- Traverse only the top half to avoid swapping each pair back

### Network and Web Output
- `TCP` carries a byte stream and `UDP` preserves datagram boundaries
- Encode the same record as `JSON` or render it through a template

## Comparing Neighboring Recipes

### Errors and Reproducible Cases
- Wrap errors with operation details while preserving the original cause
- Vary one input per **subtest**, such as the delimiter or header
- Check that bulk and streaming readers retain the same records

### Timing Boundaries
- Use `ResetTimer` to exclude fixture preparation from measurements
- Repeat identical inputs to compare time and allocations per operation
