# **Container Security (2nd Ed.)**

## What Tenants Share

### From Assets to Isolation Boundaries
- A **threat model** identifies assets, tenants and which parties trust each other
- Evaluate isolation needs separately for related services and mutually untrusted tenants

### Processes and Kernels
- Ordinary `Linux` containers rely on the same host kernel
- Virtual machines have separate guest kernels and share the virtualization layer

## How the Kernel Constrains a Process

### Resource Visibility
- **Namespaces** partition views of process IDs, mounts and networking
- The same process can have different IDs inside and outside a container

### Permitted Operations
- File permissions and `capabilities` constrain what a process may do
- `seccomp` filters system calls while access policies govern resource use

### Resource Budgets
- `cgroups` account for and limit resources across a group of processes
- A `100 MiB` limit appears as `104857600` bytes in `memory.max`
- Compare `memory.current` with the configured ceiling to distinguish usage from limits

## Tracing an Image into Deployment

### Image Contents and Inventory
- Filesystem layers combine a base image with application changes
- An `SBOM` lists components and versions to establish the scope of remediation

### Artifact Identity and Build History
- A **signature** ties a particular artifact to a signing identity
- **Build attestations** describe the inputs and process that produced an artifact

### Declared and Effective State
- `GitOps` supports configuration review and reconciliation of declared and deployed state
- Compare effective process privileges with the application’s actual requirements

## Communication and Behavior at Runtime

### Connections and Sensitive Configuration
- Network policies limit reachability and endpoint authentication establishes peer identity
- For each delivery mechanism, identify which processes can read sensitive settings

### Expected and Observed Behavior
- An installed program may have no expected role in production
- Compare process and connection events against a **behavioral baseline** to prioritize deviations
- Map `OWASP` risks to container safeguards and remaining application responsibilities
