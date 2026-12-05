# docs

Documentation for **NOVA: Non-connected Object Vision and Actuation for Proactive Smart Homes**: a camera finds wall switches, toggles and power strips, the system works out which device each one operates, and routines use them through wireless channels or, when those fail, a physical press by a robot (linear actuators on a cart in the prototype). The reference document is the [paper](NOVA_documentation.pdf) on the Proposal page.



## Project Structure

```text
docs/
├── NOVA_documentation.pdf  # the paper (IEEE format, 21 pages)
├── NOVA_documentation.tex  # its LaTeX source, with refs.bib
├── NOVA_presentation.pdf   # the presentation slides
└── wiki/                   # the development wiki, published at https://sweg9.github.io/docs/
    ├── overview/           # introduction, architecture, stack, related work, team, repositories
    ├── product/            # requirements 1 to 12, development environment, models, simulator
    ├── dataset/            # plan, PRD, prompts and the labeling spec for the switch-panel dataset
    ├── live-demo/          # plan, PRD and prompts for the Dashboard and the demo screens
    ├── api/                # API conventions and the backend spec (public/api/)
    ├── papers/             # the Proposal page: the paper and the slides
    ├── public/             # files served as they are: API specs, images, logo
    ├── scripts/            # build steps: copy the standards from harness and the PDFs above
    └── .vitepress/         # VitePress site settings and theme
```

## Wiki

The wiki is built with VitePress, with search, a PDF viewer and rendered API specs.

```bash
cd wiki
npm install
npm run dev   # http://localhost:5173/docs/
```

See [wiki/contributing.md](wiki/contributing.md) for how to add pages, PDFs and API specs. Standards and skills are not stored here. The wiki copies them from [harness](https://github.com/sweg9/harness) at build time.

## Repositories

| Repo | Role |
|---|---|
| [dataset](https://github.com/sweg9/dataset) | Photos of switch panels and their labels for the detector |
| [NOVA](https://github.com/sweg9/NOVA) | All parts in one place, by where they run: actuator, hub, server, training |
| [ai-engine](https://github.com/sweg9/ai-engine) | Recognition and checking, run in the Nitro Enclave on AWS: detectors, Linker, result check, motion planner |
| [backend-server](https://github.com/sweg9/backend-server) | FastAPI backend in two run modes: `server` (on k3s on AWS EC2) for the API, the Dashboard and monitoring; `hub` (a laptop at home) for the records, the orchestrator, channel adapters, safety gate, dashboard and the hand. The models and the autonomy policy run in a Nitro Enclave on the same EC2 instance |
| [sim-demo](https://github.com/sweg9/sim-demo) | Unity simulator, an auxiliary tool for the rough demo and tests without the real hardware |
| [live-demo](https://github.com/sweg9/live-demo) | The one front end: the resident's Dashboard and the presenter's demo screens |
| [docs](https://github.com/sweg9/docs) | This wiki |
| [harness](https://github.com/sweg9/harness) | Standards, shared skills, CI/CD, and the test and evaluation harness |

## Language

All documents and text in every repo are written in English. Code comments may be in Korean.
