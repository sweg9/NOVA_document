# Repositories

The code is in the [sweg9](https://github.com/sweg9) organization. [NOVA](https://github.com/sweg9/NOVA) gathers all of it in one place, by where each part runs: `actuator/` (firmware, simulator), `hub/`, `server/` (API, enclave, Dashboard, deploy), `common/` and `training/`. Development happens in the repos below.

| Repo | Role |
|---|---|
| [NOVA](https://github.com/sweg9/NOVA) | All parts in one place, by where they run. A snapshot of the repos below as of 2026-12-05 |
| [NOVA_AI](https://github.com/sweg9/NOVA_AI) | Recognition and checking, run in the Nitro Enclave on AWS: YOLO11n control detector, Linker (which device a key runs), MobileNet result check, motion planner, and how they are trained |
| [NOVA_backend](https://github.com/sweg9/NOVA_backend) | FastAPI backend in two run modes: `server` (on k3s on AWS EC2) for the API, the Dashboard and monitoring; `hub` (a laptop at home) for the records, the orchestrator, channel adapters, safety gate, Streamlit screen and the hand. The models and the autonomy policy run in a Nitro Enclave on the same EC2 instance. See [Stack](/overview/stack) |
| [NOVA_frontend](https://github.com/sweg9/NOVA_frontend) | `dashboard/`: the resident's Dashboard and the presenter's demo screens. `simulator/`: the Unity and web simulator, for the rough demo and tests without the real hardware |
| [NOVA_document](https://github.com/sweg9/NOVA_document) | This wiki, the paper and the slides |
| [dataset](https://github.com/sweg9/dataset) | Photos of switch panels and their labels for the detector: collection, drafting boxes, correction (private) |
| [harness](https://github.com/sweg9/harness) | Standards, shared skills, CI/CD, and the test and evaluation harness |

Until 2026-12-05 the repos were named `ai-engine`, `backend-server`, `live-demo`, `sim-demo` and `docs`. `live-demo` and `sim-demo` were merged into `NOVA_frontend` with their history and are archived.

## How they relate

```text
dataset ──> NOVA_AI ──> NOVA_backend ──> NOVA_frontend/dashboard
                             ▲
                             └── NOVA_frontend/simulator (WebSocket, stands in for the hand)
harness: build, test and release checks for every repo
```

- Photos and labels in `dataset` train and evaluate the detector in `NOVA_AI`.
- `NOVA_backend` calls `NOVA_AI` inside the Nitro Enclave on AWS, and stores mappings, routines and the log in the hub's database at home.
- The simulator connects to the Python hub through a WebSocket and stands in for the real hand (see [Simulator](/product/simulator)).
- Every repo uses the requirement numbers 1 to 12 from the [requirements](/product/requirements).

## Shared skills

Every code repo mounts `harness` as `skills/` at its root (git submodule). See [Skills](/standards/skills/).

```bash
git clone --recurse-submodules https://github.com/sweg9/<repo>.git
git submodule update --remote skills   # move to the latest skills, then commit
```
