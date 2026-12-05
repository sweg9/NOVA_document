# NOVA_document

**NOVA: Non-connected Object Vision and Actuation for Proactive Smart Homes**의 문서 저장소입니다. NOVA는 카메라로 벽 스위치, 토글, 멀티탭을 찾고, 각각이 어떤 기기를 움직이는지 알아낸 뒤, 루틴이 이를 무선 채널로 사용하거나, 무선이 실패하면 로봇(프로토타입에서는 카트 위의 리니어 액추에이터)이 물리적으로 누르게 합니다. 기준 문서는 Proposal 페이지의 [논문](NOVA_documentation.pdf)입니다.



## 프로젝트 구조

```text
NOVA_document/
├── NOVA_documentation.pdf  # 논문 (IEEE 형식, 21쪽)
├── NOVA_documentation.tex  # 논문의 LaTeX 소스, refs.bib 포함
├── NOVA_presentation.pdf   # 발표 자료
└── wiki/                   # 개발 위키, https://sweg9.github.io/NOVA_document/ 에 게시
    ├── overview/           # 소개, 아키텍처, 기술 스택, 관련 연구, 팀, 저장소
    ├── product/            # 요구사항 1~12, 개발 환경, 모델, 시뮬레이터
    ├── dataset/            # 스위치 패널 데이터셋의 계획, PRD, 프롬프트, 라벨링 명세
    ├── live-demo/          # 대시보드와 데모 화면의 계획, PRD, 프롬프트
    ├── api/                # API 규칙과 백엔드 명세 (public/api/)
    ├── papers/             # Proposal 페이지: 논문과 발표 자료
    ├── public/             # 그대로 제공되는 파일: API 명세, 이미지, 로고
    ├── scripts/            # 빌드 단계: harness의 표준과 위의 PDF 복사
    └── .vitepress/         # VitePress 사이트 설정과 테마
```

## 위키

위키는 VitePress로 만들며, 검색, PDF 뷰어, 렌더링된 API 명세를 제공합니다.

```bash
cd wiki
npm install
npm run dev   # http://localhost:5173/NOVA_document/
```

페이지, PDF, API 명세를 추가하는 방법은 [wiki/contributing.md](wiki/contributing.md)를 참고하십시오. 표준과 skill은 이 저장소에 저장하지 않습니다. 위키가 빌드할 때 [harness](https://github.com/sweg9/harness)에서 복사해 옵니다.

## 저장소

| 저장소 | 역할 |
|---|---|
| [NOVA](https://github.com/sweg9/NOVA) | 모든 부분을 실행 위치별로 한곳에 모은 저장소: actuator, hub, server, training |
| [NOVA_AI](https://github.com/sweg9/NOVA_AI) | AWS의 Nitro Enclave에서 실행되는 인식과 확인: 검출기, Linker, 결과 확인, 동작 계획기 |
| [NOVA_backend](https://github.com/sweg9/NOVA_backend) | 두 가지 실행 모드를 가진 FastAPI 백엔드: `server`(AWS EC2의 k3s)는 API, 대시보드, 모니터링을 맡고, `hub`(집 안의 노트북)는 기록, 오케스트레이터, 채널 어댑터, 안전 게이트, 대시보드, 손을 맡습니다. 모델과 자율 정책은 같은 EC2 인스턴스의 Nitro Enclave에서 실행됩니다 |
| [NOVA_frontend](https://github.com/sweg9/NOVA_frontend) | `dashboard/`: 거주자의 대시보드와 발표자의 데모 화면을 담은 유일한 프런트엔드. `simulator/`: Unity 시뮬레이터와 웹 시뮬레이터로, 실제 하드웨어 없이 간단한 데모와 테스트를 하기 위한 보조 도구 |
| [NOVA_document](https://github.com/sweg9/NOVA_document) | 이 위키 |
| [dataset](https://github.com/sweg9/dataset) | 검출기용 스위치 패널 사진과 라벨 |
| [harness](https://github.com/sweg9/harness) | 표준, 공유 skill, CI/CD, 테스트 및 평가 harness |

## 언어

README는 한국어로 씁니다. 위키, 표준, 코드와 그 밖의 문서는 영어로 씁니다. 코드 주석은 한국어로 써도 됩니다.
