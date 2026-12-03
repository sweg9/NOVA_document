# docs

Documentation for **NOVA: Non-connected Object Vision and Actuation for Proactive Smart Homes**: a camera finds wall switches, toggles and power strips, the system works out which device each one operates, and routines use them through wireless channels or, when those fail, a physical press by a robot (linear actuators on a cart in the prototype). The reference document is the [paper](NOVA_documentation.pdf) on the Proposal page.

## Documents

| File | Content |
|---|---|
| [NOVA_documentation.pdf](NOVA_documentation.pdf) | The paper (IEEE format, 21 pages). Its LaTeX source is [NOVA_documentation.tex](NOVA_documentation.tex) with [refs.bib](refs.bib) |
| [NOVA_presentation.pdf](NOVA_presentation.pdf) | The presentation slides |

## Wiki

Everything for the development wiki is in [wiki/](wiki/). It is published at **https://sweg9.github.io/docs/**, with search, a PDF viewer and rendered API specs.

```bash
cd wiki
npm install
npm run dev   # http://localhost:5173/docs/
```

See [wiki/contributing.md](wiki/contributing.md) for how to add pages, PDFs and API specs.

| Folder | Content |
|---|---|
| [wiki/overview/](wiki/overview/) | Introduction, architecture, stack, related work, team, repositories |
| [wiki/product/](wiki/product/) | Requirements 1 to 12, development environment, models, simulator |
| [wiki/dataset/](wiki/dataset/) | Plan, PRD, prompts and the labeling spec for the switch-panel dataset |
| [wiki/live-demo/](wiki/live-demo/) | Plan, PRD and prompts for the Dashboard and the demo screens |
| [wiki/api/](wiki/api/) | API conventions and the draft backend spec (`wiki/public/api/`) |
| [wiki/papers/](wiki/papers/) | The Proposal page, which shows the paper and links the slides |

Standards and skills are not stored here. The wiki copies them from [harness](https://github.com/sweg9/harness) at build time.

## Repositories

| Repo | Role |
|---|---|
| [dataset](https://github.com/sweg9/dataset) | Photos of switch panels and their labels for the detector |
| [ai-engine](https://github.com/sweg9/ai-engine) | All recognition on the hub: detectors, state classifier, result check, motion planner |
| [backend-server](https://github.com/sweg9/backend-server) | FastAPI backend in two run modes: `server` (on k3s on AWS EC2) for the API, the Dashboard and monitoring; `hub` (a laptop at home) for the records, the orchestrator, channel adapters, safety gate, dashboard and the hand. The models and the autonomy policy run in a Nitro Enclave on the same EC2 instance |
| [sim-demo](https://github.com/sweg9/sim-demo) | Unity simulator, an auxiliary tool for the rough demo and tests without the real hardware |
| [live-demo](https://github.com/sweg9/live-demo) | The one front end: the resident's Dashboard and the presenter's demo screens |
| [docs](https://github.com/sweg9/docs) | This wiki |
| [harness](https://github.com/sweg9/harness) | Standards, shared skills, CI/CD, and the test and evaluation harness |

## Language

All documents and text in every repo are written in English. Code comments may be in Korean.
