import { UI_TEXT, type SupportedLocale } from "@/lib/storybook-i18n";
import type {
  Education,
  Experience,
  HardSkillItem,
  Profile,
  ProjectShowcaseData,
  ProjectShowcaseKind,
  SoftSkillItem,
} from "@/types/portfolio";
import type { Chapter, ChapterIndexEntry } from "@/types/storybook";

type NonIdLocale = Exclude<SupportedLocale, "id">;

const PROFILE_LOCALE: Record<
  NonIdLocale,
  Pick<
    Profile,
    | "headline"
    | "introduction"
    | "aboutSummary"
    | "careerBackground"
    | "expertiseFocus"
    | "professionalInterests"
  >
> = {
  en: {
    headline: "Building Quality Through Precision, Testing, and Automation.",
    introduction:
      "Software Quality Assurance Engineer experienced across banking, financial, and enterprise web/mobile applications—from manual exploration and API/SQL validation to Playwright POM automation.",
    aboutSummary:
      "I am a Software Quality Assurance Engineer who combines analytical thinking, risk-based testing, and modern automation to help engineering teams deliver reliable products.",
    careerBackground:
      "Starting from Information Systems and enterprise Oracle Exadata infrastructure support, my career grew through banking ETL data validation at Ideaco–BNI, enterprise DMS testing at nexSoft, and cross-platform web & mobile QA at Pusat Gadai Indonesia.",
    expertiseFocus: [
      "Manual Exploratory, Functional, Regression, SIT & UAT",
      "Test Automation (Playwright TypeScript POM, Selenium, Katalon, Cucumber BDD)",
      "REST API Testing (Postman) & Performance Testing (Apache JMeter)",
      "SQL Data & ETL Validation + Web/Backend Understanding (React, Vue, Spring Boot, Node.js)",
    ],
    professionalInterests: [
      "Maintainable Test Automation Architecture & CI/CD Quality Gates",
      "API Reliability, Performance Engineering & Data Integrity",
      "Cross-functional Collaboration & Product Quality Culture",
    ],
  },
  zh: {
    headline: "以严谨、测试与自动化，铸就可靠的产品质量。",
    introduction:
      "拥有银行、金融及企业级 Web/移动端质量保障经验的 QA 工程师，涵盖手工探索性测试、API/SQL 校验与 Playwright POM 自动化测试。",
    aboutSummary:
      "我是一名注重分析思维、基于风险的测试策略与现代化自动化体系的软件质量保障工程师，致力于协助团队交付高可靠性的数字产品。",
    careerBackground:
      "从信息系统专业和 Metrodata 的 Oracle Exadata 基础设施支持起步，历经 Ideaco–BNI 银行数据与 ETL 校验、nexSoft 企业级分销系统 QA，再到 Pusat Gadai Indonesia 跨平台 Web 与移动端质量工程。",
    expertiseFocus: [
      "手工探索、功能、回归、集成（SIT）与用户验收测试（UAT）",
      "自动化测试（Playwright TypeScript POM、Selenium、Katalon、Cucumber BDD）",
      "REST API 接口测试（Postman）与性能测试（Apache JMeter）",
      "SQL 数据与 ETL 校验及前后端开发理解（React、Vue、Spring Boot、Node.js）",
    ],
    professionalInterests: [
      "可维护的自动化测试架构与 CI/CD 持续测试",
      "接口稳定性、性能工程与数据一致性保障",
      "跨职能团队协作与产品质量文化建设",
    ],
  },
  ja: {
    headline: "緻密な検証・テスト・自動化で、信頼される品質を築く。",
    introduction:
      "銀行・金融・エンタープライズ向けWeb/モバイル領域でのQA経験を持ち、手動テスト、API・SQL検証からPlaywright POM自動化まで幅広く担当しています。",
    aboutSummary:
      "リスクベースのテスト設計、的確な原因分析、保守性の高いテスト自動化を組み合わせ、エンジニアリングチームの安定したリリースを支えるQAエンジニアです。",
    careerBackground:
      "情報システム専攻およびMetrodataでのOracle Exadata基盤運用からスタートし、Ideaco–BNIでの銀行ETLデータ検証、nexSoftでのエンタープライズDMS検証を経て、現在はPusat Gadai IndonesiaでWeb・モバイル横断のQAを担当しています。",
    expertiseFocus: [
      "探索・機能・回帰・結合（SIT）・受入テスト（UAT）",
      "テスト自動化（Playwright TypeScript POM、Selenium、Katalon、Cucumber BDD）",
      "REST APIテスト（Postman）・性能試験（Apache JMeter）",
      "SQLデータ/ETL検証およびWeb/バックエンド理解（React、Vue、Spring Boot、Node.js）",
    ],
    professionalInterests: [
      "保守しやすいテスト自動化設計とCI/CD継続的テスト",
      "API信頼性・性能エンジニアリング・データ整合性",
      "開発・ビジネス部門との協業による品質文化づくり",
    ],
  },
  ko: {
    headline: "정밀한 검증, 테스팅, 자동화로 신뢰할 수 있는 품질을 만듭니다.",
    introduction:
      "은행·금융·엔터프라이즈 웹/모바일 영역에서 수동 탐색 테스트, API/SQL 검증, Playwright POM 자동화를 수행하는 Software Quality Assurance Engineer입니다.",
    aboutSummary:
      "분석적 사고와 리스크 기반 테스트 전략, 유지보수 가능한 테스트 자동화를 결합하여 팀이 안정적인 제품을 출시할 수 있도록 지원합니다.",
    careerBackground:
      "정보시스템 전공과 Metrodata의 Oracle Exadata 인프라 지원으로 커리어를 시작해 Ideaco–BNI 은행 ETL 데이터 검증, nexSoft 엔터프라이즈 DMS QA를 거쳐 현재 Pusat Gadai Indonesia에서 웹·모바일 크로스플랫폼 QA를 담당하고 있습니다.",
    expertiseFocus: [
      "수동 탐색·기능·회귀·통합(SIT)·사용자 인수 테스트(UAT)",
      "테스트 자동화 (Playwright TypeScript POM, Selenium, Katalon, Cucumber BDD)",
      "REST API 테스트 (Postman) 및 성능 테스트 (Apache JMeter)",
      "SQL 데이터·ETL 검증 및 웹/백엔드 이해 (React, Vue, Spring Boot, Node.js)",
    ],
    professionalInterests: [
      "유지보수 가능한 자동화 아키텍처와 CI/CD 품질 게이트",
      "API 신뢰성, 성능 엔지니어링 및 데이터 무결성",
      "크로스펑셔널 협업과 제품 품질 문화 구축",
    ],
  },
};

const EDUCATION_DEGREE: Record<NonIdLocale, string> = {
  en: "Bachelor of Information Systems (S.Kom)",
  zh: "信息系统学士学位（本科）",
  ja: "情報システム学士（S1）",
  ko: "정보시스템학 학사",
};

const HARD_SKILL_DESC: Record<NonIdLocale, Record<string, { desc: string; work: string }>> = {
  en: {
    playwright: {
      desc: "Modern cross-browser E2E and regression automation framework.",
      work: "Built modular automated regression suites using TypeScript Page Object Model (POM).",
    },
    selenium: {
      desc: "Web UI automation framework for repeatable functional and regression checks.",
      work: "Automated recurring verification flows for enterprise and operational web systems.",
    },
    "katalon-studio": {
      desc: "Groovy-based test automation platform for enterprise web and API flows.",
      work: "Created automation scripts for Distribution Management System modules from FSD & CRs.",
    },
    cucumber: {
      desc: "Behavior-Driven Development framework using readable Gherkin scenarios.",
      work: "Aligned automated acceptance scenarios with business requirements across teams.",
    },
    postman: {
      desc: "API testing workspace for validating endpoints, headers, and JSON payloads.",
      work: "Executed REST API contract suites for mobile and enterprise distribution backends.",
    },
    "rest-api": {
      desc: "HTTP status, request/response contract, and negative scenario verification.",
      work: "Verified reliable integration between mobile/web clients and backend services.",
    },
    "apache-jmeter": {
      desc: "Load and performance testing tool for latency and service stability checks.",
      work: "Observed service response behavior under test load before release reviews.",
    },
    typescript: {
      desc: "Statically typed JavaScript for maintainable, type-safe test automation code.",
      work: "Implemented Page Object Models and reusable assertion helpers in Playwright.",
    },
    javascript: {
      desc: "Scripting language for web test automation, Postman assertions, and browser checks.",
      work: "Authored JSON response assertion scripts in Postman and UI test utilities.",
    },
    "react-js": {
      desc: "Component-based frontend library for building modern interactive web apps.",
      work: "Built component-driven UIs, sharpening DOM, state, and frontend QA precision.",
    },
    "vue-js": {
      desc: "Progressive JavaScript framework for reactive, modular web interfaces.",
      work: "Developed structured reactive frontend views integrated with REST APIs.",
    },
    "spring-boot": {
      desc: "Java backend framework for RESTful APIs, business logic, and enterprise services.",
      work: "Built Java backend REST services and deepened API, controller, and DB testing insight.",
    },
    "nodejs-native": {
      desc: "Server-side JavaScript runtime for building native HTTP/JSON services.",
      work: "Created lightweight native HTTP APIs and backend utilities strengthening API QA.",
    },
    sql: {
      desc: "Relational database querying for transaction integrity and ETL reconciliation.",
      work: "Ran source-to-target SQL reconciliation, null/duplicate checks, and table validation.",
    },
    git: {
      desc: "Version control system for managing automation code and team collaboration.",
      work: "Maintained test automation branches and collaborative QA repositories.",
    },
    "agile-scrum": {
      desc: "Iterative delivery framework aligning STLC with sprint cycles and releases.",
      work: "Collaborated on sprint test planning, defect triage in ClickUp/Redmine, and UAT.",
    },
    "chrome-devtools": {
      desc: "Browser inspection suite for HTTP traffic, JSON payloads, and console diagnostics.",
      work: "Diagnosed network anomalies and attached clear technical evidence to bug reports.",
    },
    browserstack: {
      desc: "Cross-device and cross-browser testing cloud for web and mobile apps.",
      work: "Verified layout and functional consistency across multiple device models.",
    },
  },
  zh: {
    playwright: { desc: "现代跨浏览器端到端与回归自动化框架。", work: "使用 TypeScript POM 架构搭建模块化自动化回归套件。" },
    selenium: { desc: "用于可重复功能与回归校验的 Web UI 自动化框架。", work: "为企业及运营 Web 系统自动化重复回归流程。" },
    "katalon-studio": { desc: "基于 Groovy 的企业级 Web 与 API 自动化测试平台。", work: "依据 FSD 与变更需求编写分销管理系统自动化脚本。" },
    cucumber: { desc: "基于 Gherkin 语法的行为驱动开发（BDD）测试框架。", work: "让自动化验收场景与业务需求保持清晰一致。" },
    postman: { desc: "用于接口契约、请求头与 JSON 响应校验的 API 工具。", work: "为移动端和企业分销后端执行 REST API 契约测试集。" },
    "rest-api": { desc: "HTTP 状态码、数据结构及异常场景的接口验证。", work: "确保移动端/Web 前端与后端服务之间的稳定集成。" },
    "apache-jmeter": { desc: "用于负载与响应稳定性分析的性能测试工具。", work: "在版本发布评估前观测核心接口的并发与响应表现。" },
    typescript: { desc: "强类型语言，用于构建结构清晰、易于维护的测试代码。", work: "在 Playwright 中实现 Page Object Model 与通用断言封装。" },
    javascript: { desc: "用于 Web 测试脚本、Postman 断言与浏览器调试的脚本语言。", work: "编写 Postman 响应校验脚本与 Web 自动化工具函数。" },
    "react-js": { desc: "基于组件的现代交互式 Web 前端库。", work: "具备 React 组件化前端开发经验，加深对 DOM、状态与 UI 测试的理解。" },
    "vue-js": { desc: "渐进式响应式前端框架，适合模块化 Web 应用开发。", work: "构建响应式前端页面并完成与 REST API 的数据对接。" },
    "spring-boot": { desc: "Java 后端框架，用于构建 RESTful API 与企业级业务逻辑。", work: "具备 Java Spring Boot 后端服务开发经验，助力深度接口与数据库测试。" },
    "nodejs-native": { desc: "基于原生的服务端 JavaScript 运行时，可构建轻量 HTTP/JSON 服务。", work: "开发原生 Node.js HTTP 接口与工具脚本，强化接口与性能分析能力。" },
    sql: { desc: "用于交易一致性核对与 ETL 数据对账的关系型数据库查询。", work: "编写源到目标 SQL 对账查询，排查空值、重复及数据异常。" },
    git: { desc: "用于管理自动化测试代码与团队协作的版本控制工具。", work: "维护测试脚本分支并与研发团队协同管理代码库。" },
    "agile-scrum": { desc: "将测试生命周期（STLC）与迭代发布对齐的敏捷协作框架。", work: "参与迭代测试计划、ClickUp/Redmine 缺陷跟踪及 UAT 验收。" },
    "chrome-devtools": { desc: "用于网络请求、JSON 报文与控制台错误排查的浏览器调试工具。", work: "定位前后端交互异常并为缺陷报告提供精准技术证据。" },
    browserstack: { desc: "面向 Web 与移动应用的跨设备、跨浏览器云测平台。", work: "验证应用在多型号设备与不同浏览器下的兼容性表现。" },
  },
  ja: {
    playwright: { desc: "クロスブラウザ対応のモダンE2E・回帰テスト自動化フレームワーク。", work: "TypeScriptのPage Object Model（POM）で保守しやすい回帰スイートを構築。" },
    selenium: { desc: "Web UIの機能・回帰検証を効率化する自動化フレームワーク。", work: "エンタープライズ・業務Webアプリの定型回帰フローを自動化。" },
    "katalon-studio": { desc: "Groovyベースのエンタープライズ向けWeb/APIテスト自動化ツール。", work: "FSDと変更要求に基づき、流通管理システムの自動化スクリプトを作成。" },
    cucumber: { desc: "Gherkin記法で業務仕様とテストをつなぐBDDフレームワーク。", work: "ビジネス要件と自動化受入シナリオの整合性を維持。" },
    postman: { desc: "エンドポイント・ヘッダー・JSON仕様を検証するAPIテストツール。", work: "モバイルおよび業務バックエンドのREST API契約検証を実施。" },
    "rest-api": { desc: "HTTPステータスやペイロード仕様、異常系レスポンスの検証。", work: "モバイル/Webフロントとバックエンド間の安定した連携を確認。" },
    "apache-jmeter": { desc: "負荷試験およびレスポンス性能・安定性を検証するツール。", work: "リリース判断前にバックエンドサービスの応答傾向を測定。" },
    typescript: { desc: "型安全で保守性の高いテスト自動化コードを書くための言語。", work: "PlaywrightのPOM設計や共通アサーションヘルパーを実装。" },
    javascript: { desc: "Webテストスクリプト・Postmanアサーション・ブラウザ検証用言語。", work: "PostmanのJSON検証スクリプトやUIテストユーティリティを作成。" },
    "react-js": { desc: "コンポーネント指向のモダンWebフロントエンドライブラリ。", work: "Reactによる画面開発経験を活かし、DOMや状態遷移を踏まえた高精度なUI検証を実施。" },
    "vue-js": { desc: "リアクティブでモジュール構成に優れたプログレッシブWebフレームワーク。", work: "コンポーネント設計とREST API連携を備えたWeb画面開発を経験。" },
    "spring-boot": { desc: "RESTful APIや業務ロジックを構築するJavaバックエンドフレームワーク。", work: "Java Spring BootでのAPI実装経験により、バックエンドやDB層のテスト精度を向上。" },
    "nodejs-native": { desc: "フレームワークに依存せずHTTP/JSONサービスを構築できるJSランタイム。", work: "ネイティブNode.jsでのHTTP API実装経験を通じてAPI・性能検証力を強化。" },
    sql: { desc: "データ整合性検証およびETLソース・ターゲット照合のためのクエリ。", work: "Null/重複チェックや取引テーブルの整合性検証をSQLで実施。" },
    git: { desc: "自動化コード管理とチーム開発のためのバージョン管理システム。", work: "テストコードのブランチ運用とエンジニアチームとの協業に活用。" },
    "agile-scrum": { desc: "スプリント開発とテスト工程（STLC）を連携させるアジャイル手法。", work: "テスト計画、ClickUp/Redmineでの課題管理、UAT支援を推進。" },
    "chrome-devtools": { desc: "HTTP通信・JSONペイロード・コンソールエラーを調査する開発者ツール。", work: "通信異常の原因切り分けと再現性の高いバグレポート作成に活用。" },
    browserstack: { desc: "Web・モバイル向けのマルチデバイス/クロスブラウザ検証クラウド。", work: "複数端末・ブラウザ環境での表示および動作の一貫性を確認。" },
  },
  ko: {
    playwright: { desc: "크로스 브라우저 E2E 및 회귀 테스트 자동화 프레임워크.", work: "TypeScript Page Object Model(POM) 기반의 모듈형 회귀 자동화 구축." },
    selenium: { desc: "반복적인 웹 UI 기능 및 회귀 검증을 위한 자동화 프레임워크.", work: "엔터프라이즈 및 운영 웹 시스템의 핵심 회귀 시나리오 자동화." },
    "katalon-studio": { desc: "Groovy 기반 엔터프라이즈 웹·API 테스트 자동화 플랫폼.", work: "FSD 및 변경 요청을 바탕으로 유통 관리 시스템 자동화 스크립트 작성." },
    cucumber: { desc: "Gherkin 시나리오로 비즈니스 요구사항을 연결하는 BDD 프레임워크.", work: "자동화 인수 테스트 시나리오를 비즈니스 기준과 일치시킴." },
    postman: { desc: "엔드포인트·헤더·JSON 응답 계약을 검증하는 API 테스트 도구.", work: "모바일 및 엔터프라이즈 백엔드용 REST API 테스트 컬렉션 실행." },
    "rest-api": { desc: "HTTP 상태 코드, 페이로드 구조 및 예외 시나리오 검증.", work: "모바일/웹 클라이언트와 백엔드 서비스 간 안정적 연동 확인." },
    "apache-jmeter": { desc: "부하 테스트 및 응답 시간·안정성 분석을 위한 성능 테스트 도구.", work: "출시 전 핵심 서비스의 부하 상황 응답 특성 점검." },
    typescript: { desc: "유지보수성과 타입 안정성이 높은 테스트 자동화 코드 작성 언어.", work: "Playwright POM 구조 및 재사용 가능한 검증 헬퍼 구현." },
    javascript: { desc: "웹 자동화 스크립트, Postman 어서션 및 브라우저 검사용 언어.", work: "Postman JSON 응답 검증 스크립트 및 UI 테스트 유틸리티 작성." },
    "react-js": { desc: "컴포넌트 기반의 모던 인터랙티브 웹 프론트엔드 라이브러리.", work: "React UI 개발 경험을 바탕으로 DOM·상태 흐름을 고려한 정밀한 웹 QA 수행." },
    "vue-js": { desc: "반응형 컴포넌트와 모듈형 구조의 프로그레시브 웹 프레임워크.", work: "구조화된 반응형 프론트엔드 화면과 REST API 연동 개발 경험." },
    "spring-boot": { desc: "RESTful API와 비즈니스 로직을 구축하는 Java 백엔드 프레임워크.", work: "Java Spring Boot 백엔드 개발 경험으로 API·DB 계층 테스트 통찰력 강화." },
    "nodejs-native": { desc: "프레임워크 오버헤드 없이 HTTP/JSON 서비스를 구축하는 서버 JS 런타임.", work: "네이티브 Node.js HTTP API 구현 경험으로 API 및 성능 분석 역량 강화." },
    sql: { desc: "트랜잭션 무결성 및 ETL 소스-타겟 대조를 위한 관계형 DB 쿼리.", work: "Null·중복 점검, 데이터 매핑 검증 및 거래 테이블 정합성 확인." },
    git: { desc: "자동화 코드 관리와 팀 협업을 위한 분산 버전 관리 시스템.", work: "테스트 자동화 브랜치 관리 및 엔지니어링 팀과의 코드 협업." },
    "agile-scrum": { desc: "스프린트와 출시 일정에 테스트 생명주기(STLC)를 맞추는 애자일 방식.", work: "테스트 계획, ClickUp/Redmine 결함 추적, UAT 지원 참여." },
    "chrome-devtools": { desc: "HTTP 트래픽, JSON 페이로드 및 콘솔 오류 진단 브라우저 도구.", work: "네트워크 이상 원인 분석 및 명확한 버그 리포트 증빙 확보." },
    browserstack: { desc: "웹·모바일 크로스 디바이스 및 크로스 브라우저 클라우드 테스트 도구.", work: "다양한 단말기·브라우저 환경에서 UI 및 기능 일관성 검증." },
  },
};

const SOFT_SKILL_LOCALE: Record<NonIdLocale, Record<string, { desc: string; work: string }>> = {
  en: {
    "analytical-thinking": {
      desc: "Breaking down complex business specs into risk-prioritized test scenarios.",
      work: "Translated nexSoft FSD & Change Requests into structured functional test cases and designed BNI ETL validation checks.",
    },
    "problem-solving": {
      desc: "Tracing root causes systematically across UI, backend services, and databases.",
      work: "Combined Chrome DevTools HTTP/JSON inspection, JBoss server logs, and SQL queries to accelerate bug fixes.",
    },
    "attention-to-detail": {
      desc: "Spotting subtle UX, input validation, and data-integrity gaps before release.",
      work: "Caught negative edge cases in PGI web/mobile flows and null/duplicate anomalies in Maverick ODS.",
    },
    communication: {
      desc: "Delivering clear, objective defect reports with exact reproduction steps.",
      work: "Documented structured bug tickets with visual and log evidence across ClickUp and Redmine.",
    },
    "team-collaboration": {
      desc: "Working seamlessly alongside developers, BAs, and operations teams.",
      work: "Supported SIT, UAT, and fix re-testing across PGI, nexSoft, and Ideaco–BNI teams.",
    },
    "time-management": {
      desc: "Balancing exploratory coverage and regression automation under release timelines.",
      work: "Prioritized critical transaction paths manually while automating recurring checks with Playwright POM.",
    },
    adaptability: {
      desc: "Adapting rapidly across domains, architectures, and testing toolchains.",
      work: "Transitioned smoothly from Oracle Exadata (Metrodata) to Banking Data QA (BNI), Enterprise DMS (nexSoft), and Web/Mobile QA (PGI).",
    },
  },
  zh: {
    "analytical-thinking": { desc: "将复杂业务需求拆解为基于风险的清晰测试场景。", work: "在 nexSoft 将 FSD 与变更需求转化为系统测试用例，在 BNI 设计 ETL 数据校验方案。" },
    "problem-solving": { desc: "从界面层到接口、日志与数据库系统性地定位缺陷根因。", work: "结合 Chrome DevTools、JBoss 日志与 SQL 查询快速协助研发定位问题。" },
    "attention-to-detail": { desc: "细致捕捉输入校验、边界条件与数据一致性中的微小隐患。", work: "在 PGI 跨端流程和 Maverick ODS 数据核对中及时发现异常与空值问题。" },
    communication: { desc: "客观清晰地输出复现步骤、影响范围与技术证据。", work: "在 ClickUp 与 Redmine 中编写结构化缺陷报告，提升团队修复效率。" },
    "team-collaboration": { desc: "与研发、业务分析及运营团队在各阶段紧密配合。", work: "在 PGI、nexSoft 及 Ideaco–BNI 深度参与 SIT、UAT 与回归复测。" },
    "time-management": { desc: "在发布周期内合理分配手工探索测试与自动化回归优先级。", work: "核心交易路径优先手工深测，高频回归场景交由 Playwright POM 执行。" },
    adaptability: { desc: "快速融入不同行业领域、系统架构与技术栈环境。", work: "顺利跨越 Oracle 基础设施、银行数据 QA、企业分销系统及跨端 Web/移动 QA。" },
  },
  ja: {
    "analytical-thinking": { desc: "複雑な業務仕様をリスク優先のテストシナリオへ整理する力。", work: "nexSoftのFSD・変更要求からテストケースを設計し、BNIのETL検証計画を構築。" },
    "problem-solving": { desc: "UIからAPI、ログ、DBまで体系的に原因を切り分ける力。", work: "Chrome DevTools・JBossログ・SQLクエリを組み合わせてバグ原因を迅速に特定。" },
    "attention-to-detail": { desc: "入力バリデーションやデータ不整合の微細な違和感を見逃さない注意力。", work: "PGIのWeb/モバイル異常系やMaverick ODSのNull・重複不整合を早期検出。" },
    communication: { desc: "再現手順とエビデンスを明確・客観的に伝えるコミュニケーション力。", work: "ClickUpやRedmineで再現手順と証跡を備えた分かりやすい不具合報告を作成。" },
    "team-collaboration": { desc: "開発者・BA・運用チームと円滑に連携して品質を守る姿勢。", work: "PGI・nexSoft・Ideaco–BNI各現場でSIT・UAT・修正再テストを協調推進。" },
    "time-management": { desc: "リリース日程の中でリスク優先の検証と自動化を両立する管理力。", work: "重要業務フローの手動探索とPlaywright POMによる回帰自動化をバランス良く運用。" },
    adaptability: { desc: "異なる業界ドメインやアーキテクチャへ柔軟に適応する力。", work: "Oracle基盤運用から銀行データQA、業務DMS、Web・モバイルQAへ円滑に領域拡大。" },
  },
  ko: {
    "analytical-thinking": { desc: "복잡한 비즈니스 명세를 리스크 기반 테스트 시나리오로 구조화하는 역량.", work: "nexSoft FSD·변경 요청을 테스트 케이스로 전환하고 BNI ETL 검증 시나리오를 설계." },
    "problem-solving": { desc: "UI, API, 서버 로그, DB까지 결함의 근본 원인을 체계적으로 추적.", work: "Chrome DevTools, JBoss 로그, SQL 쿼리를 조합해 버그 원인 분석과 수정을 가속화." },
    "attention-to-detail": { desc: "입력 검증 오류, 엣지 케이스, 데이터 정합성 문제를 꼼꼼히 포착.", work: "PGI 웹·모바일 예외 흐름과 Maverick ODS Null·중복 이상 데이터를 조기 발견." },
    communication: { desc: "재현 절차와 기술 증빙을 객관적이고 명확하게 전달하는 소통 능력.", work: "ClickUp 및 Redmine에 시각 자료와 로그를 포함한 구조화된 버그 리포트 작성." },
    "team-collaboration": { desc: "개발자·비즈니스 분석가·운영팀과 긴밀하게 협업하는 태도.", work: "PGI, nexSoft, Ideaco–BNI 프로젝트에서 SIT, UAT, 수정 재테스트를 협업 수행." },
    "time-management": { desc: "출시 일정에 맞춰 리스크 중심 수동 테스트와 자동화의 균형을 관리.", work: "핵심 거래 흐름을 우선 수동 검증하고 반복 회귀 테스트를 Playwright POM으로 자동화." },
    adaptability: { desc: "다양한 산업 도메인, 시스템 아키텍처, 기술 스택에 빠르게 적응.", work: "Oracle 인프라 지원에서 은행 데이터 QA, 엔터프라이즈 DMS, 웹·모바일 QA까지 유연하게 확장." },
  },
};

const EXPERIENCE_LOCALE: Record<
  NonIdLocale,
  Record<
    string,
    {
      periodLabel: string;
      description: string;
      responsibilities: string[];
      learnings: string[];
      presenterSpeech: string;
    }
  >
> = {
  en: {
    metrodata: {
      periodLabel: "June 2023 – December 2023",
      description:
        "My first professional chapter started at the system foundation layer—maintaining Oracle Exadata and ILOM-OS environments, automating routine health checks via Bash/Shell, and coordinating technical incidents with Oracle Support for national-scale systems.",
      responsibilities: [
        "Maintained stability and operational readiness of Oracle Exadata and ILOM-OS infrastructure.",
        "Developed Bash/Shell health-check scripts to detect anomalies faster.",
        "Managed technical incident documentation and follow-ups with Oracle Support.",
        "Supported application availability across Data Center and Disaster Recovery Center (DC/DRC).",
      ],
      learnings: [
        "Learned how critical behind-the-scenes infrastructure reliability is before users ever touch an app.",
      ],
      presenterSpeech:
        "My professional journey began at Metrodata Group in Oracle Exadata infrastructure—building discipline in system reliability and incident documentation.",
    },
    ideaco: {
      periodLabel: "December 2023 – July 2024",
      description:
        "This chapter marked my transition into dedicated Quality Assurance. Within a high-precision banking environment, I created test plans, executed functional and integration scenarios, and verified source-to-target ETL data accuracy on the Maverick Operational Data Store.",
      responsibilities: [
        "Prepared test plans and scenarios and executed 500+ test cases for the Maverick ODS bootcamp project.",
        "Prepared test plans and scenarios aligned with business requirements and data flow architecture.",
        "Executed functional, integration, performance, security, and data validation checks on backend services and DB queries.",
        "Validated cross-platform banking ETL processes using SQL to ensure data consistency.",
        "Documented data discrepancies and verified fixes with engineering teams.",
      ],
      learnings: [
        "True software quality lives not only in the UI, but also in every verified row inside the database.",
      ],
      presenterSpeech:
        "In BNI's banking environment via Ideaco, I focused on backend testing and SQL ETL validation. For confidentiality, no internal screenshots are shown.",
    },
    nexsoft: {
      periodLabel: "December 2023 – April 2025",
      description:
        "At nexSoft, I worked full-time as a Software Quality Assurance Engineer—translating Functional Specification Documents (FSD) and Change Requests into structured test scenarios for ND6 and Nexchief, combining API, JBoss log, SQL validation, and test automation.",
      responsibilities: [
        "Performed 300+ manual and automated test cases covering functional, regression, and UAT for ND6 and Nexchief.",
        "Translated FSD and Change Requests into traceable functional, regression, and UAT test scenarios.",
        "Validated APIs with Postman and checked relational data integrity using SQL / SQLYog.",
        "Monitored JBoss application logs to help pinpoint defect root causes accurately.",
        "Developed and executed automated scripts using Katalon Studio (Groovy) and Selenium.",
        "Managed defects in Redmine with Customer Service, Business Analysts, and Developers; participated in UAT and prepared QA reports for deployment readiness.",
      ],
      learnings: [
        "Clear traceability from FSD to test cases and defect reports speeds up collaboration across QA, dev, and business teams.",
      ],
      presenterSpeech:
        "At nexSoft, I focused full-time on QA Engineering—turning FSDs and Change Requests for ND6 & Nexchief into manual, API, SQL, and automated checks.",
    },
    pgi: {
      periodLabel: "April 2025 – Present",
      description:
        "In this Enterprise Quality Engineering phase, my scope expanded across operational web and Android/iOS mobile applications—blending test planning, exploratory manual QA, API & performance testing, and Playwright TypeScript Page Object Model (POM) automation.",
      responsibilities: [
        "Planned and executed web and Android/iOS mobile testing (functional, regression, integration, UAT, E2E).",
        "Developed and maintained test cases, executed scenarios, documented results, and automated checks using Playwright POM.",
        "Performed REST API testing with Postman, performance checks with Apache JMeter, and HTTP/JSON inspection via Chrome DevTools.",
        "Tracked and verified ClickUp defects by severity and priority; documented 100+ defects using Jam.dev.",
        "Used Chrome DevTools to inspect HTTP requests/responses, headers, payloads, and JSON while troubleshooting frontend/API issues; collaborated in Agile/Scrum teams.",
      ],
      learnings: [
        "Playwright automation with a clean Page Object Model keeps cross-platform regression fast, reliable, and maintainable.",
      ],
      presenterSpeech:
        "At Pusat Gadai Indonesia's head office in AKR Tower, West Jakarta, I safeguard Pugindo Web and GAOL Android/iOS with Playwright POM, Postman, JMeter, ClickUp, and Jam.dev.",
    },
  },
  zh: {
    metrodata: {
      periodLabel: "2023年6月 – 2023年12月",
      description: "我的第一份正式工作始于系统底层架构：负责维护 Oracle Exadata 与 ILOM-OS 环境，编写 Bash/Shell 健康巡检脚本，并与 Oracle Support 协同处理国家级业务系统的技术事件。",
      responsibilities: [
        "维护生产环境 Oracle Exadata 与 ILOM-OS 基础设施的稳定性与可用性。",
        "编写 Bash/Shell 例行健康检查脚本以加快异常发现速度。",
        "记录并跟进与 Oracle Support 协作的技术故障工单。",
        "保障数据中心（DC）与灾备中心（DRC）应用系统的持续运行。",
      ],
      learnings: ["深刻理解了幕后基础设施可靠性对终端用户体验的关键意义。"],
      presenterSpeech: "我的职业生涯从 Metrodata Group 的 Oracle Exadata 基础设施起步，培养了严谨的系统稳定性与事件记录习惯。",
    },
    ideaco: {
      periodLabel: "2023年12月 – 2024年7月",
      description: "这一阶段成为我迈向专业 QA 领域的重要桥梁。在高精度的银行环境中，我编写测试计划并执行功能与集成验证，同时使用 SQL 核对 Maverick ODS 的跨平台 ETL 数据准确性。",
      responsibilities: [
        "根据业务需求和数据流架构制定测试计划与测试场景。",
        "对后端服务与数据库查询执行功能、集成、性能、安全及数据校验测试。",
        "使用 SQL 验证跨平台银行 ETL 流程，保障源到目标数据一致。",
        "记录数据差异并与开发团队共同复测验证修复结果。",
      ],
      learnings: ["软件质量不仅体现在界面上，更体现在数据库每一行精准无误的数据中。"],
      presenterSpeech: "通过 Ideaco 派驻 BNI 银行项目期间，我专注于后端测试与 SQL ETL 校验。出于保密要求，本页不展示内部截图。",
    },
    nexsoft: {
      periodLabel: "2023年12月 – 2025年4月",
      description: "在 nexSoft 期间我专职担任 QA 工程师，将 FSD 功能规格书与变更请求转化为 ND6 和 Nexchief 的完整测试场景，并结合 Postman 接口、JBoss 日志、SQL 校验与自动化测试。",
      responsibilities: [
        "将 FSD 与变更请求拆解为可追溯的功能、回归及 UAT 测试用例。",
        "使用 Postman 验证接口并通过 SQL/SQLYog 核对数据一致性。",
        "排查 JBoss 应用日志以精准定位缺陷根因。",
        "使用 Katalon Studio 与 Selenium 自动化重点场景并在 Redmine 跟踪缺陷。",
      ],
      learnings: ["从 FSD 到测试用例与缺陷报告的清晰追溯大幅提升了跨团队协作效率。"],
      presenterSpeech: "在 nexSoft，我将 ND6 与 Nexchief 的 FSD 和变更需求转化为手工、API、SQL 及自动化测试方案。",
    },
    pgi: {
      periodLabel: "2025年4月 – 至今",
      description: "在企业级质量工程阶段，测试范围覆盖运营 Web 与 Android/iOS 移动端应用，融合手工探索测试、API 与性能测试以及基于 Playwright TypeScript POM 的自动化回归。",
      responsibilities: [
        "规划并执行 Web 与 Android/iOS 应用的功能、回归、集成、UAT 与端到端测试。",
        "使用 Playwright（TypeScript POM）、Selenium、Katalon Studio 与 Cucumber BDD 编写和维护自动化脚本。",
        "通过 Postman 进行 REST API 测试、Apache JMeter 进行性能验证、Chrome DevTools 排查 HTTP/JSON。",
        "在 ClickUp 中按严重程度和优先级跟踪、验证缺陷，并使用 Jam.dev 记录 100 多个缺陷。",
      ],
      learnings: ["采用 Page Object Model 的 Playwright 自动化让跨平台回归校验更稳健、更易维护。"],
      presenterSpeech: "在 Pusat Gadai Indonesia，我负责 Pugindo Web 与 GAOL 移动端跨平台质量保障，结合 Playwright POM、Postman 与 JMeter。",
    },
  },
  ja: {
    metrodata: {
      periodLabel: "2023年6月 – 2023年12月",
      description: "キャリアの第一歩はシステム基盤から始まりました。Oracle ExadataおよびILOM-OS環境の保守、Bash/Shellによるヘルスチェック自動化、Oracle Supportとの障害連携を担当しました。",
      responsibilities: [
        "Oracle ExadataおよびILOM-OS本番インフラの安定稼働を維持。",
        "異常検知を迅速化するためのBash/Shellヘルスチェックスクリプトを作成。",
        "Oracle Supportと連携した技術インシデント記録および対応管理。",
        "データセンター（DC/DRC）環境でのアプリケーション可用性を支援。",
      ],
      learnings: ["ユーザーが画面を操作する前の基盤安定性がいかに重要かを体感しました。"],
      presenterSpeech: "Metrodata GroupでのOracle Exadata基盤運用からキャリアを始め、安定運用と障害記録の規律を学びました。",
    },
    ideaco: {
      periodLabel: "2023年12月 – 2024年7月",
      description: "高い正確性が求められる銀行環境でQAエンジニアとしての専門性を確立しました。Maverick ODSのバックエンド検証およびSQLによるETLデータ照合を担当しました。",
      responsibilities: [
        "業務要件およびデータフロー構成に基づきテスト計画・シナリオを策定。",
        "バックエンドサービスとDBクエリの機能・結合・性能・セキュリティ・データ検証を実施。",
        "SQLを用いて銀行システム間のETL処理とデータ整合性を検証。",
        "データ不整合を記録し、開発チームと修正後の再検証を実施。",
      ],
      learnings: ["ソフトウェア品質はUIだけでなく、データベース内部の整合性によって支えられています。"],
      presenterSpeech: "Ideaco経由で参画したBNI銀行環境では、バックエンド試験とSQL ETL検証を担当。機密保護のため社内画面は非公開です。",
    },
    nexsoft: {
      periodLabel: "2023年12月 – 2025年4月",
      description: "nexSoftでは専任QAエンジニアとして、FSD仕様書と変更要求からND6およびNexchiefのテストシナリオを作成。PostmanによるAPI検証、JBossログ解析、SQL確認、自動化を推進しました。",
      responsibilities: [
        "FSDと変更要求から機能・回帰・UATのテストシナリオを体系的に設計。",
        "PostmanでのAPI検証およびSQL/SQLYogによるデータ整合性チェックを実施。",
        "JBossアプリケーションログを解析し不具合の根本原因特定を支援。",
        "Katalon Studio・Seleniumによる自動化およびRedmineでの不具合管理を担当。",
      ],
      learnings: ["FSDからテストケース・不具合報告までのトレーサビリティがチーム連携を加速します。"],
      presenterSpeech: "nexSoftではND6とNexchiefのFSD・変更要求を手動・API・SQL・自動化テストへと落とし込みました。",
    },
    pgi: {
      periodLabel: "2025年4月 – 現在",
      description: "業務WebアプリおよびAndroid/iOSモバイルアプリ横断の品質保証を担当。手動探索テスト、API・性能検証、Playwright（TypeScript POM）自動化を組み合わせてリリース品質を守っています。",
      responsibilities: [
        "WebおよびAndroid/iOSアプリの機能・回帰・結合・UAT・E2Eテストを計画・実行。",
        "Playwright（TypeScript POM）、Selenium、Katalon Studio、Cucumber BDDで自動化を構築・保守。",
        "PostmanによるAPI試験、JMeterによる性能検証、Chrome DevToolsでのHTTP/JSON解析を実施。",
        "ClickUpで重要度・優先度別に不具合を管理し、Jam.devで100件以上を記録。",
      ],
      learnings: ["POM設計のPlaywright自動化により、回帰テストの安定性と保守性が大きく向上しました。"],
      presenterSpeech: "Pusat Gadai IndonesiaではPugindo WebとGAOLモバイルを横断して、Playwright POM・Postman・JMeterで品質を守っています。",
    },
  },
  ko: {
    metrodata: {
      periodLabel: "2023년 6월 – 2023년 12월",
      description: "첫 커리어는 시스템 기반 인프라에서 시작했습니다. Oracle Exadata와 ILOM-OS 환경을 유지관리하고 Bash/Shell 헬스체크 스크립트를 작성하며 Oracle Support와 기술 장애 대응을 수행했습니다.",
      responsibilities: [
        "운영 환경의 Oracle Exadata 및 ILOM-OS 인프라 안정성과 가용성 유지.",
        "이상 징후 조기 탐지를 위한 Bash/Shell 정기 점검 스크립트 개발.",
        "Oracle Support와의 기술 장애 문서화 및 후속 조치 관리.",
        "DC/DRC 환경에서의 애플리케이션 운영 가용성 지원.",
      ],
      learnings: ["사용자가 서비스를 만나기 전 보이지 않는 인프라 신뢰성이 얼마나 중요한지 배웠습니다."],
      presenterSpeech: "Metrodata Group의 Oracle Exadata 인프라에서 커리어를 시작해 시스템 안정성과 장애 문서화 역량을 다졌습니다.",
    },
    ideaco: {
      periodLabel: "2023년 12월 – 2024년 7월",
      description: "높은 정확성이 요구되는 은행 환경에서 전문 QA로 도약한 시기입니다. Maverick ODS의 백엔드 테스트와 SQL 기반 ETL 데이터 정합성 검증을 수행했습니다.",
      responsibilities: [
        "비즈니스 요구사항과 데이터 흐름 아키텍처에 맞춘 테스트 계획 및 시나리오 수립.",
        "백엔드 서비스와 DB 쿼리에 대한 기능·통합·성능·보안·데이터 검증 실행.",
        "SQL을 활용한 은행 플랫폼 간 ETL 프로세스 및 데이터 일관성 검증.",
        "데이터 불일치 이슈 기록 및 개발팀과 수정 사항 재검증.",
      ],
      learnings: ["진정한 소프트웨어 품질은 UI뿐 아니라 데이터베이스의 모든 행의 무결성에서 완성됩니다."],
      presenterSpeech: "Ideaco를 통해 참여한 BNI 은행 프로젝트에서는 백엔드 테스트와 SQL ETL 검증에 집중했습니다. 보안상 내부 화면은 공개하지 않습니다.",
    },
    nexsoft: {
      periodLabel: "2023년 12월 – 2025년 4월",
      description: "nexSoft에서 전담 QA 엔지니어로 근무하며 FSD 명세서와 변경 요청을 ND6·Nexchief 테스트 시나리오로 전환하고 Postman API, JBoss 로그, SQL 검증 및 자동화를 수행했습니다.",
      responsibilities: [
        "FSD와 변경 요청을 추적 가능한 기능·회귀·UAT 테스트 시나리오로 도출.",
        "Postman으로 API를 검증하고 SQL/SQLYog로 관계형 데이터 정합성 확인.",
        "JBoss 애플리케이션 로그 모니터링으로 결함의 근본 원인 분석 지원.",
        "Katalon Studio·Selenium으로 주요 시나리오 자동화 및 Redmine 결함 관리.",
      ],
      learnings: ["FSD에서 테스트 케이스와 결함 리포트까지의 추적성이 팀 협업을 크게 가속화합니다."],
      presenterSpeech: "nexSoft에서는 ND6와 Nexchief의 FSD·변경 요청을 수동, API, SQL, 자동화 테스트로 체계화했습니다.",
    },
    pgi: {
      periodLabel: "2025년 4월 – 현재",
      description: "운영 웹과 Android/iOS 모바일 앱을 아우르는 크로스플랫폼 품질 엔지니어링을 담당하며 수동 탐색 테스트, API·성능 검증, Playwright TypeScript POM 자동화를 운영하고 있습니다.",
      responsibilities: [
        "웹 및 Android/iOS 앱의 기능·회귀·통합·UAT·E2E 테스트 계획 및 실행.",
        "Playwright(TypeScript POM), Selenium, Katalon Studio, Cucumber BDD 자동화 구축·유지보수.",
        "Postman API 테스트, Apache JMeter 성능 점검, Chrome DevTools HTTP/JSON 분석 수행.",
        "ClickUp에서 심각도·우선순위별 결함을 추적하고 Jam.dev로 100건 이상 기록.",
      ],
      learnings: ["Page Object Model 기반 Playwright 자동화로 크로스플랫폼 회귀 테스트를 안정적이고 효율적으로 유지합니다."],
      presenterSpeech: "Pusat Gadai Indonesia에서 Playwright POM, Postman, JMeter를 활용해 Pugindo 웹과 GAOL 모바일 품질을 관리합니다.",
    },
  },
};

const SHOWCASE_LOCALE: Record<
  NonIdLocale,
  Partial<
    Record<
      ProjectShowcaseKind,
      Partial<
        Pick<
          ProjectShowcaseData,
          | "sectionName"
          | "period"
          | "title"
          | "subtitle"
          | "presenterSpeech"
          | "presenterNote"
          | "overview"
          | "businessContext"
          | "disclaimer"
          | "responsibilities"
          | "modulesTested"
          | "positiveScenarios"
          | "negativeScenarios"
          | "defectPolicy"
          | "results"
          | "learnings"
          | "nextHint"
        >
      > & {
        externalLabel?: string;
        publicFeatures?: string[];
        confidentialSteps?: { step: string; title: string; description: string }[];
      }
    >
  >
> = {
  en: {
    "pgi-public-web": {
      sectionName: "Digital Pawnshop Experience",
      period: "April 2025 – Present",
      subtitle: "Introduction to Pusat Gadai Indonesia's Digital Ecosystem",
      presenterSpeech:
        "Here I introduce Pusat Gadai Indonesia's digital ecosystem via its public website before walking through my personal QA contributions on GAOL Mobile and the internal Pugindo web app.",
      presenterNote: "Company Product Context · Not Claiming Ownership of Public Website",
      overview:
        "PT Pusat Gadai Indonesia (PGI) is a nationwide private pawnshop institution licensed and supervised by Indonesia's Financial Services Authority (OJK). Its public website serves as the official gateway for electronics, vehicle BPKB, and gold pawn services alongside the GAOL mobile app.",
      businessContext:
        "Understanding the customer-facing business lines ensures QA test scenarios stay aligned with real branch and digital customer journeys.",
      disclaimer:
        "Accuracy note: This public website is shown solely as company product context—not a claim of personal ownership. My personal QA contributions focus on GAOL Mobile and the internal Pugindo Web App.",
      externalLabel: "Open Website",
      nextHint: "Continue to Part 2/3 — GAOL Mobile Application Showcase",
    },
    "pgi-gaol-mobile": {
      sectionName: "GAOL Mobile Showcase",
      period: "April 2025 – Present",
      subtitle: "Customer Digital Service App on Android & iOS",
      presenterSpeech:
        "This is GAOL Mobile, Pusat Gadai Indonesia's official customer app. My QA role spans Android & iOS testing, REST API validation, and backend performance checks.",
      overview:
        "GAOL by Pusat Gadai Indonesia delivers digital pawnshop services—installment payments, transaction extensions, biometric login, and nearest-branch lookup.",
      externalLabel: "View on Google Play",
      publicFeatures: [
        "Digital installment payments",
        "Pawn transaction extensions",
        "Biometric login (Fingerprint / Face ID)",
        "Nearest branch / outlet locator",
        "Customer transaction history",
        "Latest promotions & offers",
      ],
      responsibilities: [
        "Executed manual functional, regression, integration, UAT, and E2E testing on Android & iOS.",
        "Validated REST API endpoints (status codes, headers, JSON payloads) using Postman.",
        "Observed service performance with Apache JMeter and documented 100+ defects using Jam.dev.",
      ],
      nextHint: "Continue to GAOL Mobile QA Testing & Verification",
    },
    "pgi-gaol-qa": {
      sectionName: "GAOL Mobile · QA Testing",
      period: "April 2025 – Present",
      subtitle: "Mobile, API & Service Performance Testing Scenarios",
      presenterSpeech:
        "Mobile QA goes beyond screens—I verify API synchronization and graceful handling under slow or unstable network conditions.",
      overview:
        "Cross-platform Android & iOS QA documentation for GAOL Mobile combining UI validation, REST API contracts, and performance checks.",
      modulesTested: [
        "Core authentication and user journeys across Android & iOS",
        "Data synchronization between mobile screens and backend REST APIs",
        "Network timeout, error handling, and transaction history consistency",
      ],
      positiveScenarios: [
        "Core user journeys behave consistently across Android and iOS with accurate backend sync.",
        "REST API endpoints return expected status codes and contract-compliant JSON payloads.",
      ],
      negativeScenarios: [
        "Slow connections, timeouts, or API errors are handled gracefully without app crashes.",
        "Invalid user input triggers clear, helpful validation messages.",
      ],
      defectPolicy:
        "Defects are tracked and verified in ClickUp by severity and priority; 100+ defects are documented with Jam.dev.",
      results:
        "Mobile test execution, API contract verification, JMeter observations, and 100+ Jam.dev defect records support release-readiness reviews.",
      learnings:
        "Thorough mobile QA pairs cross-OS UI verification with backend API contract and resilience checks.",
      nextHint: "Continue to Part 3/3 — Internal Application Quality Assurance (Pugindo)",
    },
    "pgi-internal-qa": {
      sectionName: "Internal Application QA",
      period: "April 2025 – Present",
      subtitle: "Pugindo Web App — Operational Testing & Playwright POM Automation",
      presenterSpeech:
        "For the internal Pugindo web app, I safeguard operational workflows from manual exploratory testing through TypeScript Playwright POM regression automation.",
      overview:
        "Quality assurance for the internal Pugindo operational web app to keep transaction and data workflows reliable across regular feature releases.",
      disclaimer:
        "Only the safe login screen provided by the portfolio owner is shown—zero operational data, zero credentials, and zero internal URLs.",
      modulesTested: [
        "Operational user authentication and role permissions",
        "Web operational transaction and data management flows",
        "Form validation, workflow statuses, and HTTP/JSON integration",
      ],
      positiveScenarios: [
        "Authorized users complete transactions and data updates accurately according to business rules.",
        "UI and backend integration returns valid HTTP success responses and JSON structures.",
      ],
      negativeScenarios: [
        "Missing required fields, invalid formats, and boundary violations display clear validation errors.",
        "Unauthorized access or expired sessions are handled securely without exposing internal data.",
      ],
      defectPolicy:
        "Defects are tracked and verified in ClickUp by severity and priority; more than 100 are documented with Jam.dev.",
      results:
        "Structured scenarios and reusable Playwright POM scripts support regression verification; more than 100 defects are documented with Jam.dev.",
      learnings:
        "Combining manual exploratory sharpness with clean Playwright POM architecture delivers faster, more dependable QA feedback.",
      nextHint: "Continue to Next Company Showcase — nexSoft (Enterprise DMS)",
    },
    "nexsoft-dms": {
      sectionName: "Enterprise DMS Showcase",
      period: "December 2023 – April 2025",
      subtitle: "ND6 & NexDist — Enterprise Distribution Management System QA",
      presenterSpeech:
        "This is nexSoft's enterprise distribution portal (NexDist / ND6). Because it leads to a login portal with X-Frame-Options: SAMEORIGIN, it is presented in a safe browser mockup with an external link.",
      overview:
        "nexSoft builds Distribution Management Systems (ND6 / NexDist and Nexchief) serving large-scale enterprise distribution networks with interconnected business rules.",
      businessContext:
        "Every update from Functional Specification Documents (FSD) and Change Requests requires careful testing to prevent regressions across connected modules.",
      disclaimer:
        "NexDist points to an authenticated login portal (X-Frame-Options: SAMEORIGIN). Provided purely as a public system reference with zero credentials or internal data.",
      externalLabel: "Open NexDist",
      responsibilities: [
        "Translated FSD documents and Change Requests into functional, regression, and UAT test scenarios.",
        "Validated APIs with Postman and verified database transaction consistency via SQL / SQLYog.",
        "Reviewed JBoss server logs to help isolate defect root causes.",
        "Automated selected regression checks with Katalon Studio & Selenium and managed bugs in Redmine.",
      ],
      nextHint: "Continue to Page 2/2 — Testing Documentation, SQL & Automation at nexSoft",
    },
    "nexsoft-qa": {
      sectionName: "ND6 & Nexchief · QA Detail",
      period: "December 2023 – April 2025",
      subtitle: "FSD Traceability, SQL Validation, JBoss Logs & Automation",
      presenterSpeech:
        "Effective enterprise QA at nexSoft relied on clear traceability from FSD specs to test cases—verified all the way down to JBoss logs and SQL tables.",
      overview:
        "Summary of functional testing, API integration checks, relational database verification, and targeted automation for ND6 and Nexchief.",
      modulesTested: [
        "ND6 operational distribution modules scoped in FSD & Change Requests",
        "Management and integration modules on Nexchief",
        "Supporting API services and relational transaction data consistency",
      ],
      positiveScenarios: [
        "Feature changes match approved FSD workflows and persist consistent database records.",
        "Regression flows across impacted modules remain stable after Change Requests.",
      ],
      negativeScenarios: [
        "Business-rule boundaries and invalid inputs trigger proper validation without unhandled JBoss exceptions.",
        "Cross-service data mismatches are caught early via SQL and Postman API verification.",
      ],
      defectPolicy:
        "Defects were tracked in internal Redmine tickets with logs and verification evidence without exposing client data.",
      results:
        "More than 300 manual and automated test cases supported functional, regression, UAT, and enterprise release-readiness reviews.",
      learnings:
        "Reading functional specs deeply and validating directly at the SQL layer elevates the value of QA findings for developers.",
      nextHint: "Continue to Confidential Case Study — Ideaco · BNI",
    },
    "bni-confidential-story": {
      sectionName: "Confidential Case Study",
      period: "December 2023 – July 2024",
      subtitle: "Confidential Case Study — Maverick Operational Data Store (ODS)",
      presenterSpeech:
        "Because this project took place in BNI's banking environment, zero internal screenshots or customer data are shown. Instead, this generic process diagram illustrates my QA and Data Engineering workflow.",
      overview:
        "Through PT Idea Kolaborasi Utama (Ideaco) at Bank Negara Indonesia (BNI), I served as a Quality Assurance & Data Engineer validating backend services and ETL data accuracy on the Maverick Operational Data Store.",
      disclaimer:
        "Confidential Case Study: Zero internal screenshots, customer data, transaction records, internal URLs, credentials, or proprietary database schemas.",
      confidentialSteps: [
        {
          step: "01",
          title: "Project Background",
          description:
            "The Operational Data Store consolidates cross-platform banking operational data where integration accuracy and data completeness are critical.",
        },
        {
          step: "02",
          title: "QA Scope",
          description:
          "Prepared test plans and scenarios and executed 500+ functional, integration, performance, security, and data validation test cases on backend services.",
        },
        {
          step: "03",
          title: "Data Engineering Activities",
          description:
            "Verified cross-platform source-to-target ETL data transformations using structured SQL queries to confirm mapping consistency.",
        },
      ],
      nextHint: "Continue to Page 2/2 — Data Validation Process, Tools & Learnings",
    },
    "bni-confidential-validation": {
      sectionName: "Data Validation & Learnings",
      period: "December 2023 – July 2024",
      title: "Data Validation Process, Tools & Learnings",
      subtitle: "Source-to-Target ETL Reconciliation & Backend Quality Assurance",
      presenterSpeech:
        "Working in banking taught me one enduring principle: software quality is equally measured by the integrity of every row inside the database.",
      overview:
        "Generic overview of data validation stages and backend QA practices without disclosing confidential banking schemas.",
      confidentialSteps: [
        {
          step: "04",
          title: "Validation Process",
          description:
            "Executed source-to-target SQL reconciliation checking row counts, transformation rules, null handling, and backend response consistency.",
        },
        {
          step: "05",
          title: "Challenges & Learnings",
          description:
            "High-dependency banking systems require strict precision, clean validation evidence, and objective engineering collaboration.",
        },
      ],
      positiveScenarios: [
        "Valid source records transform accurately into target ODS tables without missing rows.",
        "Backend services and queries return consistent structures across functional and integration checks.",
      ],
      negativeScenarios: [
        "Null values, duplicates, or type mismatches are caught early by SQL reconciliation queries.",
        "ETL mapping anomalies are documented with objective evidence before downstream stages.",
      ],
      results:
        "More than 500 test cases covered functional, integration, performance, security, data validation, and ETL reconciliation to safeguard operational data consistency.",
      learnings:
        "Precision at the data layer builds trust in financial systems; SQL-based testing delivers clear, indisputable quality evidence.",
      nextHint: "Continue to Chapter 07 — Next Chapter (Epilogue)",
    },
  },

  zh: {
    "pgi-public-web": {
      sectionName: "数字典当生态官网",
      period: "2025年4月 – 至今",
      subtitle: "Pusat Gadai Indonesia 数字生态概览",
      presenterSpeech: "这里先通过企业官网介绍 Pusat Gadai Indonesia 的数字业务生态，随后展示我在 GAOL 移动端与内部系统 Pugindo 中的个人 QA 贡献。",
      presenterNote: "企业产品背景介绍 · 非个人构建官网声明",
      overview: "PT Pusat Gadai Indonesia (PGI) 是受印尼金融服务管理局（OJK）监管的全国性典当金融企业，官网提供电子产品、车辆证件与黄金典当服务信息及 GAOL 应用入口。",
      disclaimer: "准确性说明：此官网仅作为企业业务背景展示，不代表全部官网内容由个人完成。我的个人 QA 贡献集中于 GAOL 移动应用与 Pugindo 内部 Web 系统。",
      externalLabel: "打开网站",
      nextHint: "继续查看 2/3 — GAOL 移动应用展示",
    },
    "pgi-gaol-mobile": {
      sectionName: "GAOL 移动应用展示",
      period: "2025年4月 – 至今",
      subtitle: "Android 与 iOS 客户端数字服务应用",
      presenterSpeech: "这是 Pusat Gadai Indonesia 官方客户应用 GAOL Mobile。我的 QA 工作涵盖 Android/iOS 测试、REST API 校验与性能检测。",
      overview: "GAOL 为客户提供分期还款、典当延期、生物识别登录与附近网点查询等便捷移动金融服务。",
      externalLabel: "在 Google Play 查看",
      publicFeatures: ["线上分期还款", "典当交易续期", "生物识别登录（指纹 / 面容）", "附近网点查询", "个人交易历史记录", "最新优惠与活动信息"],
      responsibilities: [
        "在 Android 与 iOS 平台执行手工功能、回归、集成、UAT 与端到端测试。",
        "使用 Postman 验证 REST API 状态码、请求头与 JSON 报文契约。",
        "使用 Apache JMeter 观测服务性能，并通过 Jam.dev 记录 100 多个缺陷。",
      ],
      nextHint: "继续查看 GAOL Mobile QA 测试文档",
    },
    "pgi-gaol-qa": {
      sectionName: "GAOL · QA 测试验证",
      period: "2025年4月 – 至今",
      subtitle: "移动端、API 与服务性能测试场景",
      presenterSpeech: "移动端 QA 不止于界面显示，更要确保接口数据同步准确，且在弱网或异常响应下依然稳定不崩溃。",
      overview: "GAOL Mobile 跨平台 Android/iOS 测试实践，覆盖界面流、REST API 契约和性能观测。",
      nextHint: "继续查看 3/3 — 内部系统质量保障（Pugindo Web App）",
    },
    "pgi-internal-qa": {
      sectionName: "内部应用质量保障",
      period: "2025年4月 – 至今",
      subtitle: "Pugindo Web App — 业务测试与 Playwright POM 自动化",
      presenterSpeech: "针对 Pugindo 内部运营 Web 系统，我从手工探索性测试到 Playwright TypeScript POM 回归自动化全程保障发布质量。",
      disclaimer: "仅展示所有者提供的安全登录界面截图——不含任何业务数据、凭据或内部 URL。",
      nextHint: "继续查看下一家企业展示 — nexSoft（企业级 DMS）",
    },
    "nexsoft-dms": {
      sectionName: "企业级 DMS 展示",
      period: "2023年12月 – 2025年4月",
      subtitle: "ND6 & NexDist — 企业分销管理系统质量保障",
      presenterSpeech: "这是 nexSoft 的企业分销系统入口（NexDist / ND6）。由于页面指向登录门户且受 X-Frame-Options 限制，这里以安全浏览器模型与官方外链展示。",
      disclaimer: "NexDist 指向身份认证登录门户（X-Frame-Options: SAMEORIGIN），仅作系统外部参考，不含任何凭据或内部数据。",
      externalLabel: "打开 NexDist",
      nextHint: "继续查看 2/2 — nexSoft 测试文档、SQL 与自动化",
    },
    "nexsoft-qa": {
      sectionName: "ND6 & Nexchief · QA 详情",
      period: "2023年12月 – 2025年4月",
      subtitle: "FSD 追溯、SQL 校验、JBoss 日志与自动化",
      presenterSpeech: "在 nexSoft 做好企业级 QA 的关键，是从 FSD 规格书清晰追溯到测试用例，并一路验证至 JBoss 日志与 SQL 数据表。",
      nextHint: "继续查看保密案例研究 — Ideaco · BNI",
    },
    "bni-confidential-story": {
      sectionName: "保密案例研究",
      period: "2023年12月 – 2024年7月",
      subtitle: "保密案例研究 — Maverick 运营数据存储（ODS）",
      presenterSpeech: "由于该项目位于 BNI 银行核心数据环境，严禁展示内部截图或客户数据。我通过通用架构与流程图来说明 QA 与数据工程实践。",
      disclaimer: "保密案例研究：不包含任何内部系统截图、客户数据、交易明细、内部链接、凭据或数据库结构。",
      confidentialSteps: [
        { step: "01", title: "项目背景", description: "运营数据存储（ODS）汇集跨平台银行业务数据，集成准确性与数据完整性至关重要。" },
        { step: "02", title: "QA 测试范围", description: "依据业务需求制定测试计划，覆盖后端服务的功能、集成、性能、安全与数据校验。" },
        { step: "03", title: "数据工程实践", description: "通过结构化 SQL 查询校验跨平台源到目标 ETL 转换逻辑与映射一致性。" },
      ],
      nextHint: "继续查看 2/2 — 数据校验流程、工具与收获",
    },
    "bni-confidential-validation": {
      sectionName: "数据校验与收获",
      period: "2023年12月 – 2024年7月",
      title: "数据校验流程、工具与专业收获",
      subtitle: "源到目标 ETL 对账与后端质量保障",
      presenterSpeech: "银行项目让我深刻体会到：真正的软件质量同样由数据库里每一条准确可靠的数据来定义。",
      confidentialSteps: [
        { step: "04", title: "校验流程", description: "通过 SQL 执行源到目标对账，核查记录数、转换规则、空值处理与后端响应一致性。" },
        { step: "05", title: "挑战与收获", description: "高依赖度金融系统要求极高严谨度、完整客观的校验凭证以及高效的研发协作。" },
      ],
      nextHint: "继续前往第 07 章 — 展望与下一步",
    },
  },

  ja: {
    "pgi-public-web": {
      sectionName: "デジタル質屋エコシステム",
      period: "2025年4月 – 現在",
      subtitle: "Pusat Gadai Indonesia デジタルサービス紹介",
      presenterSpeech: "まず公式ウェブサイトを通じてPusat Gadai Indonesiaの事業エコシステムを紹介し、続いてGAOLモバイルおよび社内Webアプリでの私のQA貢献をご案内します。",
      presenterNote: "企業プロダクト背景紹介・公開サイトの個人制作主張ではありません",
      disclaimer: "補足：公開サイトは企業エコシステムの背景紹介であり、個人制作を主張するものではありません。私のQA担当はGAOLモバイルと社内Pugindo Webアプリです。",
      externalLabel: "公式サイトを開く",
      nextHint: "パート2/3 — GAOLモバイルアプリ紹介へ",
    },
    "pgi-gaol-mobile": {
      sectionName: "GAOL モバイル紹介",
      period: "2025年4月 – 現在",
      subtitle: "Android・iOS向け公式デジタルサービスアプリ",
      presenterSpeech: "こちらがPusat Gadai Indonesia公式アプリGAOL Mobileです。Android/iOS検証、PostmanでのREST API検証、性能確認を担当しています。",
      externalLabel: "Google Playで見る",
      publicFeatures: ["分割払いのオンライン決済", "取引期間の延長手続き", "生体認証ログイン（指紋・顔認証）", "最寄り店舗・支店検索", "取引履歴の確認", "最新プロモーション情報"],
      nextHint: "GAOLモバイルのQAテスト詳細へ",
    },
    "pgi-gaol-qa": {
      sectionName: "GAOL · QAテスト検証",
      period: "2025年4月 – 現在",
      subtitle: "モバイル・API・性能テストのシナリオと検証",
      presenterSpeech: "モバイルQAは画面確認にとどまらず、API同期や低速ネットワーク時の安定性まで検証します。",
      nextHint: "パート3/3 — 社内WebアプリQA（Pugindo）へ",
    },
    "pgi-internal-qa": {
      sectionName: "社内アプリQA",
      period: "2025年4月 – 現在",
      subtitle: "Pugindo Web App — 業務検証とPlaywright POM自動化",
      presenterSpeech: "社内業務WebアプリPugindoでは、手動探索テストからTypeScript Playwright POMによる回帰自動化まで一貫して品質を守っています。",
      disclaimer: "所有者が提供した安全なログイン画面のみを表示しています（業務データ・認証情報・社内URLは一切非公開）。",
      nextHint: "次の企業紹介 — nexSoft（エンタープライズDMS）へ",
    },
    "nexsoft-dms": {
      sectionName: "エンタープライズDMS紹介",
      period: "2023年12月 – 2025年4月",
      subtitle: "ND6 & NexDist — 流通管理システムの品質保証",
      presenterSpeech: "こちらはnexSoftの流通管理ポータル（NexDist / ND6）です。ログイン画面かつX-Frame-Options保護のため、安全なブラウザモックアップと外部リンクで紹介しています。",
      disclaimer: "NexDistは認証ログイン画面（X-Frame-Options: SAMEORIGIN）のため、認証情報や社内データを一切含まない外部参照として掲載しています。",
      externalLabel: "NexDistを開く",
      nextHint: "ページ2/2 — nexSoftのQA詳細・SQL・自動化へ",
    },
    "nexsoft-qa": {
      sectionName: "ND6 & Nexchief · QA詳細",
      period: "2023年12月 – 2025年4月",
      subtitle: "FSD追跡性・SQL整合性・JBossログ解析・自動化",
      presenterSpeech: "nexSoftでのQAの要は、FSD仕様書からテストケースへの明確なトレーサビリティと、JBossログ・SQL層までの徹底検証でした。",
      nextHint: "機密ケーススタディ — Ideaco・BNIへ",
    },
    "bni-confidential-story": {
      sectionName: "機密ケーススタディ",
      period: "2023年12月 – 2024年7月",
      subtitle: "機密ケーススタディ — Maverick Operational Data Store (ODS)",
      presenterSpeech: "BNI銀行環境での案件のため、社内画面や顧客データは一切掲載していません。代わりに汎用プロセス図でQAとデータエンジニアリングの取り組みを解説します。",
      disclaimer: "機密ケーススタディ：社内スクリーンショット、顧客データ、取引情報、社内URL、認証情報、DBスキーマは一切含みません。",
      confidentialSteps: [
        { step: "01", title: "プロジェクト背景", description: "銀行システム横断の運用データを統合するODSでは、連携精度とデータ完全性が最優先事項でした。" },
        { step: "02", title: "QA担当範囲", description: "業務要件に基づくテスト計画を策定し、バックエンドの機能・結合・性能・セキュリティ・データ検証を実施。" },
        { step: "03", title: "データエンジニアリング業務", description: "SQLクエリでソースからターゲットODSへのETL変換処理とマッピング整合性を検証。" },
      ],
      nextHint: "ページ2/2 — データ検証プロセス・ツール・学びへ",
    },
    "bni-confidential-validation": {
      sectionName: "データ検証と学び",
      period: "2023年12月 – 2024年7月",
      title: "データ検証プロセス・使用ツール・学び",
      subtitle: "ソース・ターゲットETL照合とバックエンド品質保証",
      presenterSpeech: "銀行プロジェクトを通じて、真のソフトウェア品質はデータベース内の1レコードごとの正確さでも測られることを学びました。",
      confidentialSteps: [
        { step: "04", title: "検証プロセス", description: "SQLによるソース・ターゲット照合で件数一致、変換ルール、Null処理、バックエンド応答を確認。" },
        { step: "05", title: "課題と学び", description: "依存度の高い金融基盤では緻密な精度、客観的な証跡、開発チームとの明確な連携が不可欠です。" },
      ],
      nextHint: "第07章 — 次のステップ（エピローグ）へ",
    },
  },

  ko: {
    "pgi-public-web": {
      sectionName: "디지털 전당포 생태계",
      period: "2025년 4월 – 현재",
      subtitle: "Pusat Gadai Indonesia 디지털 생태계 소개",
      presenterSpeech: "먼저 공식 웹사이트를 통해 Pusat Gadai Indonesia의 디지털 생태계를 소개한 뒤, 제가 QA를 담당한 GAOL 모바일과 내부 Pugindo 웹 앱을 안내해 드립니다.",
      presenterNote: "기업 제품 배경 소개 · 공개 웹사이트 개인 제작 주장 아님",
      disclaimer: "안내: 이 공식 웹사이트는 기업 제품 맥락을 소개하기 위한 것이며 개인 제작을 주장하지 않습니다. 저의 QA 기여는 GAOL 모바일과 내부 Pugindo 웹 앱에 집중되어 있습니다.",
      externalLabel: "웹사이트 열기",
      nextHint: "파트 2/3 — GAOL 모바일 앱 쇼케이스로 이동",
    },
    "pgi-gaol-mobile": {
      sectionName: "GAOL 모바일 쇼케이스",
      period: "2025년 4월 – 현재",
      subtitle: "Android & iOS 고객용 디지털 서비스 앱",
      presenterSpeech: "Pusat Gadai Indonesia의 공식 고객 앱 GAOL Mobile입니다. 저는 Android/iOS 크로스플랫폼 테스트, Postman API 검증, 성능 점검을 담당했습니다.",
      externalLabel: "Google Play에서 보기",
      publicFeatures: ["모바일 할부금 납부", "거래 기간 연장", "생체 인증 로그인 (지문 / Face ID)", "가까운 지점 찾기", "고객 거래 내역 조회", "최신 프로모션 및 혜택 안내"],
      nextHint: "GAOL 모바일 QA 테스트 문서로 이동",
    },
    "pgi-gaol-qa": {
      sectionName: "GAOL · QA 테스트 검증",
      period: "2025년 4월 – 현재",
      subtitle: "모바일·API·성능 테스트 시나리오",
      presenterSpeech: "모바일 QA는 화면 확인을 넘어 API 동기화와 불안정한 네트워크 환경에서도 앱이 안정적으로 동작하는지 검증하는 과정입니다.",
      nextHint: "파트 3/3 — 내부 웹 앱 QA (Pugindo)로 이동",
    },
    "pgi-internal-qa": {
      sectionName: "내부 웹 앱 QA",
      period: "2025년 4월 – 현재",
      subtitle: "Pugindo Web App — 운영 테스트 및 Playwright POM 자동화",
      presenterSpeech: "내부 운영 웹 앱 Pugindo에서는 수동 탐색 테스트부터 TypeScript Playwright POM 회귀 자동화까지 전반적인 품질을 검증하고 있습니다.",
      disclaimer: "소유자가 제공한 안전한 로그인 화면만 표시하며 운영 데이터·계정 정보·내부 URL은 전혀 포함하지 않습니다.",
      nextHint: "다음 기업 쇼케이스 — nexSoft (엔터프라이즈 DMS)로 이동",
    },
    "nexsoft-dms": {
      sectionName: "엔터프라이즈 DMS 쇼케이스",
      period: "2023년 12월 – 2025년 4월",
      subtitle: "ND6 & NexDist — 엔터프라이즈 유통 관리 시스템 QA",
      presenterSpeech: "nexSoft의 엔터프라이즈 유통 포털(NexDist / ND6)입니다. 로그인 화면이며 X-Frame-Options 정책이 적용되어 있어 안전한 브라우저 목업과 외부 링크로 소개합니다.",
      disclaimer: "NexDist는 인증 로그인 포털(X-Frame-Options: SAMEORIGIN)이며, 계정 정보나 내부 데이터 없이 시스템 참고 링크만 제공합니다.",
      externalLabel: "NexDist 열기",
      nextHint: "페이지 2/2 — nexSoft QA 상세, SQL 및 자동화로 이동",
    },
    "nexsoft-qa": {
      sectionName: "ND6 & Nexchief · QA 상세",
      period: "2023년 12월 – 2025년 4월",
      subtitle: "FSD 추적성, SQL 검증, JBoss 로그 분석 및 자동화",
      presenterSpeech: "nexSoft 엔터프라이즈 QA의 핵심은 FSD 명세서에서 테스트 케이스까지의 명확한 추적성과 JBoss 로그·SQL 테이블 단계까지의 검증이었습니다.",
      nextHint: "기밀 사례 연구 — Ideaco · BNI로 이동",
    },
    "bni-confidential-story": {
      sectionName: "기밀 사례 연구",
      period: "2023년 12월 – 2024년 7월",
      subtitle: "Confidential Case Study — Maverick Operational Data Store (ODS)",
      presenterSpeech: "BNI 은행 환경의 프로젝트이므로 내부 스크린샷이나 고객 데이터는 전혀 표시하지 않습니다. 대신 일반 프로세스 다이어그램으로 QA 및 데이터 엔지니어링 흐름을 설명합니다.",
      disclaimer: "기밀 사례 연구: 내부 앱 화면, 고객 데이터, 거래 내역, 내부 URL, 계정 정보 및 DB 스키마를 일절 공개하지 않습니다.",
      confidentialSteps: [
        { step: "01", title: "프로젝트 배경", description: "은행 플랫폼 전반의 운영 데이터를 통합하는 ODS에서는 연동 정확성과 데이터 무결성이 최우선입니다." },
        { step: "02", title: "QA 수행 범위", description: "비즈니스 요구사항 기반 테스트 계획을 수립하고 백엔드 기능·통합·성능·보안·데이터 검증을 수행했습니다." },
        { step: "03", title: "데이터 엔지니어링 활동", description: "구조화된 SQL 쿼리로 소스에서 타겟 ODS까지의 ETL 데이터 변환과 매핑 일관성을 검증했습니다." },
      ],
      nextHint: "페이지 2/2 — 데이터 검증 프로세스, 도구 및 배움으로 이동",
    },
    "bni-confidential-validation": {
      sectionName: "데이터 검증 및 배움",
      period: "2023년 12월 – 2024년 7월",
      title: "데이터 검증 프로세스, 도구 및 배움",
      subtitle: "소스-타겟 ETL 대조 및 백엔드 품질 보증",
      presenterSpeech: "은행 환경에서의 경험은 진정한 소프트웨어 품질이 데이터베이스의 모든 행의 정확성으로도 증명된다는 원칙을 가르쳐 주었습니다.",
      confidentialSteps: [
        { step: "04", title: "검증 프로세스", description: "SQL 소스-타겟 대조로 건수, 변환 규칙, Null 처리 및 백엔드 응답 정합성을 체계적으로 검증했습니다." },
        { step: "05", title: "도전 과제와 배움", description: "의존도가 높은 금융 시스템에서는 정밀한 검증, 객관적 증빙, 개발팀과의 명확한 협업이 필수입니다." },
      ],
      nextHint: "07장 — 다음 단계(에필로그)로 이동",
    },
  },
};

const CHAPTER_TEXT: Record<
  NonIdLocale,
  Record<
    string,
    {
      chapterNumber?: string;
      title?: string;
      subtitle?: string;
      period?: string;
      sectionName?: string;
      quote?: string;
      paragraphs?: string[];
      highlights?: string[];
      closingTransition?: string;
      nextChapterHint?: string;
      goals?: { title: string; description: string }[];
    }
  >
> = {
  en: {
    cover: { chapterNumber: "COVER", title: "My Career Journey", period: "2023 – Present" },
    "bab-01-opener": {
      chapterNumber: "CH 01",
      title: "The Beginning",
      subtitle: "Academic Foundation in Information Systems",
      sectionName: "Chapter Opener",
      quote: "Every meaningful professional journey starts with curiosity and a strong academic foundation.",
      paragraphs: [
        "This career journey began upon completing my Bachelor of Information Systems at Universitas Stikubank Semarang in 2023.",
        "Through academic studies, I learned how information systems support real business processes, protect data accuracy, and guide reliable decisions.",
      ],
    },
    "bab-01-transition": {
      chapterNumber: "CH 01",
      title: "From Classroom to Industry",
      subtitle: "Core Foundations & Career Transition",
      sectionName: "Transition",
      paragraphs: [
        "Understanding SDLC, relational database modeling, and structured business analysis prepared me for enterprise technology environments.",
        "Entering the industry taught one clear truth: software is not finished when code runs—it is finished when it proves reliable in users' hands.",
      ],
      highlights: [
        "Structured system requirements analysis and business flow mapping.",
        "Relational SQL fundamentals and data integrity awareness.",
        "Analytical precision in spotting workflow gaps and edge cases.",
      ],
      closingTransition: "With those foundations in place, my first professional role began at the deepest layer of enterprise systems.",
      nextChapterHint: "Continue to Chapter 02 — First Professional Experience",
    },
    "bab-02-opener": {
      chapterNumber: "CH 02",
      title: "First Professional Step",
      subtitle: "Safeguarding Enterprise Infrastructure",
      period: "Jun 2023 – Dec 2023",
      sectionName: "Chapter Opener",
      quote: "Understanding how infrastructure holds up under pressure builds deep sensitivity to system stability.",
      paragraphs: [
        "At PT Mitra Integrasi Informatika (Metrodata Group), I started as an Oracle Administrator & System Support engineer.",
        "This role immersed me in enterprise system reliability and operational discipline across Data Center and Disaster Recovery environments.",
      ],
    },
    "bab-02-detail": { chapterNumber: "CH 02", period: "Jun 2023 – Dec 2023", sectionName: "Experience", nextChapterHint: "Continue to Chapter 03 — QA & Data Engineering" },
    "bab-03-opener": {
      chapterNumber: "CH 03",
      title: "QA & Data Engineering",
      subtitle: "Testing Precision in Banking",
      period: "Dec 2023 – Jul 2024",
      sectionName: "Chapter Opener",
      quote: "In banking, a single data discrepancy matters. This is where true Quality Assurance discipline was forged.",
      paragraphs: [
        "Joining PT Idea Kolaborasi Utama (Ideaco) on assignment at Bank Negara Indonesia (BNI) became a defining bridge into Quality Assurance.",
        "As a Quality Assurance & Data Engineer, I safeguarded backend quality and end-to-end ETL data accuracy.",
      ],
    },
    "bab-03-detail": { chapterNumber: "CH 03", period: "Dec 2023 – Jul 2024", sectionName: "Data & QA", nextChapterHint: "Continue to Chapter 04 — Software Quality Assurance" },
    "bab-04-opener": {
      chapterNumber: "CH 04",
      title: "Software Quality Assurance",
      subtitle: "End-to-End Enterprise Application Testing",
      period: "Dec 2023 – Apr 2025",
      sectionName: "Chapter Opener",
      quote: "Turning complex specifications into clear, traceable test scenarios is the craft of product quality.",
      paragraphs: [
        "At PT Paramadaksa Teknologi Nusantara (nexSoft), I focused full-time as a Software Quality Assurance Engineer.",
        "My focus was balancing manual precision, API/SQL technical checks, and targeted automation for enterprise Distribution Management Systems.",
      ],
    },
    "bab-04-detail": { chapterNumber: "CH 04", period: "Dec 2023 – Apr 2025", sectionName: "QA & Automation", nextChapterHint: "Continue to Chapter 05 — Enterprise Quality Engineering" },
    "bab-05-opener": {
      chapterNumber: "CH 05",
      title: "Enterprise Quality Engineering",
      subtitle: "Web, Android & iOS Mobile, API, and Modern Automation",
      period: "Apr 2025 – Present",
      sectionName: "Chapter Opener",
      quote: "Modern quality demands cross-platform discipline: sharp in manual exploration, structured in test automation.",
      paragraphs: [
        "At PT Pusat Gadai Indonesia (PGI), my QA scope expanded across operational web apps, Android & iOS mobile apps, REST APIs, and performance testing.",
        "Here, my Playwright TypeScript Page Object Model automation matured to keep releases both fast and dependable.",
      ],
    },
    "bab-05-detail": { chapterNumber: "CH 05", period: "Apr 2025 – Present", sectionName: "Cross-Platform QA", nextChapterHint: "Continue to Chapter 06 — Project Showcases" },
    "bab-06-opener": {
      chapterNumber: "CH 06",
      title: "Project Showcases",
      subtitle: "Guided Case Studies Across Real Enterprise Systems",
      period: "Project Archive",
      sectionName: "Showcase Intro",
      quote: "Every project leaves lasting lessons—from understanding business risk to verifying fixes with real evidence.",
      paragraphs: [
        "This chapter presents structured, anime-guided showcases of real systems I worked with: product context, QA scope, positive & negative scenarios, tools, and verified outcomes.",
        "All visuals are sanitized and confidential information—credentials, customer data, and internal banking screens—is never disclosed.",
      ],
      highlights: [
        "Pusat Gadai Indonesia — Public Website, GAOL Mobile & Internal Pugindo QA",
        "nexSoft — Enterprise Distribution Management System (NexDist / ND6 & Nexchief)",
        "Ideaco – BNI — Confidential Case Study: QA & Data Engineering (Maverick ODS)",
      ],
    },
    "bab-07-epilogue": {
      chapterNumber: "CH 07",
      title: "Next Chapter",
      subtitle: "Building Trust Into Every Software Release",
      period: "Vision & Future",
      sectionName: "Epilogue",
      quote: "Quality is not just about finding bugs—it is about building confidence across every stage of software engineering.",
      paragraphs: [
        "The journey continues. From academic roots and infrastructure support to banking data QA and cross-platform web & mobile automation, each chapter deepened my commitment to Software Quality Engineering.",
      ],
      goals: [
        { title: "Software Quality Engineering", description: "Embedding quality practices from requirement planning through post-release verification." },
        { title: "Sustainable Test Automation", description: "Advancing Playwright, TypeScript POM architecture, and CI/CD continuous testing." },
        { title: "Full-Stack QA Perspective", description: "Combining API, performance, data validation, and React/Vue/Spring Boot/Node.js awareness." },
      ],
    },
  },
  zh: {
    cover: { chapterNumber: "封面", title: "我的职业成长故事", period: "2023 – 至今" },
    "bab-01-opener": { chapterNumber: "第 01 章", title: "旅程起点", subtitle: "信息系统专业学术基础", sectionName: "章节开篇" },
    "bab-01-transition": { chapterNumber: "第 01 章", title: "从校园迈向职场", subtitle: "知识沉淀与职业转型", sectionName: "成长过渡" },
    "bab-02-opener": { chapterNumber: "第 02 章", title: "首份职业经历", subtitle: "守护企业级基础设施", period: "2023.06 – 2023.12", sectionName: "章节开篇" },
    "bab-02-detail": { chapterNumber: "第 02 章", period: "2023.06 – 2023.12", sectionName: "工作详情" },
    "bab-03-opener": { chapterNumber: "第 03 章", title: "QA 与数据工程", subtitle: "银行业高精度数据与后端测试", period: "2023.12 – 2024.07", sectionName: "章节开篇" },
    "bab-03-detail": { chapterNumber: "第 03 章", period: "2023.12 – 2024.07", sectionName: "工作详情" },
    "bab-04-opener": { chapterNumber: "第 04 章", title: "软件质量保障", subtitle: "企业级分销系统全流程测试", period: "2024.08 – 2025.04", sectionName: "章节开篇" },
    "bab-04-detail": { chapterNumber: "第 04 章", period: "2024.08 – 2025.04", sectionName: "工作详情" },
    "bab-05-opener": { chapterNumber: "第 05 章", title: "企业级质量工程", subtitle: "Web、Android/iOS 移动端与现代自动化", period: "2025.04 – 至今", sectionName: "章节开篇" },
    "bab-05-detail": { chapterNumber: "第 05 章", period: "2025.04 – 至今", sectionName: "工作详情" },
    "bab-06-opener": {
      chapterNumber: "第 06 章",
      title: "项目文档与展示",
      subtitle: "真实企业系统测试案例导览",
      period: "项目档案",
      sectionName: "项目开篇",
      quote: "每一个项目都留下宝贵经验——从理解业务风险，到以可靠证据验证质量。",
      paragraphs: [
        "本章通过动漫角色导览方式，系统呈现我实际参与的企业级项目：产品背景、QA 职责、正负向测试场景、工具实践与可验证成果。",
        "所有展示素材均已脱敏，绝不披露任何账号凭证、客户信息或银行内部系统界面。",
      ],
      highlights: [
        "Pusat Gadai Indonesia — 企业官网、GAOL 移动应用与 Pugindo 内部 QA",
        "nexSoft — 企业级分销管理系统（NexDist / ND6 与 Nexchief）",
        "Ideaco – BNI — 保密案例研究：QA 与数据工程（Maverick ODS）",
      ],
    },
    "bab-07-epilogue": {
      chapterNumber: "第 07 章",
      title: "迈向下一章",
      subtitle: "为每一次软件发布建立信任",
      period: "未来愿景",
      sectionName: "尾声",
      quote: "质量保障不仅是发现缺陷，更是在软件工程的每个阶段建立信任。",
      paragraphs: [
        "旅程仍在继续。从高校信息系统基础、基础设施支持到银行数据校验与跨平台自动化测试，每一章都深化了我对软件质量工程的热爱与专业追求。",
      ],
      goals: [
        { title: "软件质量工程", description: "将质量实践贯穿需求评审、测试设计到发布后验收。" },
        { title: "可持续自动化测试", description: "持续深耕 Playwright、TypeScript POM 架构与 CI/CD 持续测试。" },
        { title: "全栈质量视角", description: "融合 API、性能、数据校验与 React/Vue/Spring Boot/Node.js 技术理解。" },
      ],
    },
  },
  ja: {
    cover: { chapterNumber: "表紙", title: "キャリアストーリーブック", period: "2023 – 現在" },
    "bab-01-opener": { chapterNumber: "第01章", title: "旅のはじまり", subtitle: "情報システム学での基礎構築", sectionName: "章の導入" },
    "bab-01-transition": { chapterNumber: "第01章", title: "大学からプロの世界へ", subtitle: "学びとキャリアの転換点", sectionName: "転換点" },
    "bab-02-opener": { chapterNumber: "第02章", title: "初のキャリア経験", subtitle: "エンタープライズ基盤の安定運用", period: "2023年6月–12月", sectionName: "章の導入" },
    "bab-02-detail": { chapterNumber: "第02章", period: "2023年6月–12月", sectionName: "業務詳細" },
    "bab-03-opener": { chapterNumber: "第03章", title: "QA＆データエンジニアリング", subtitle: "銀行環境での緻密な品質検証", period: "2023年12月–2024年7月", sectionName: "章の導入" },
    "bab-03-detail": { chapterNumber: "第03章", period: "2023年12月–2024年7月", sectionName: "業務詳細" },
    "bab-04-opener": { chapterNumber: "第04章", title: "ソフトウェア品質保証", subtitle: "業務アプリケーションの包括的テスト", period: "2023年12月–2025年4月", sectionName: "章の導入" },
    "bab-04-detail": { chapterNumber: "第04章", period: "2023年12月–2025年4月", sectionName: "業務詳細" },
    "bab-05-opener": { chapterNumber: "第05章", title: "エンタープライズ品質工学", subtitle: "Web・Android/iOS・API・モダン自動化", period: "2025年4月–現在", sectionName: "章の導入" },
    "bab-05-detail": { chapterNumber: "第05章", period: "2025年4月–現在", sectionName: "業務詳細" },
    "bab-06-opener": {
      chapterNumber: "第06章",
      title: "プロジェクト実績紹介",
      subtitle: "実務システムごとのQAガイド",
      period: "実績アーカイブ",
      sectionName: "実績導入",
      quote: "すべてのプロジェクトが確かな学びを残す——ビジネスリスクの理解から、根拠ある品質検証まで。",
      paragraphs: [
        "本章では実際に携わった実務システムをキャラクターガイド形式で紹介します。製品概要、QA担当範囲、正常系・異常系シナリオ、活用ツール、検証結果を整理しています。",
        "掲載ビジュアルはすべて安全に処理されており、認証情報・顧客データ・銀行内部画面は一切含みません。",
      ],
      highlights: [
        "Pusat Gadai Indonesia — 公式Webサイト・GAOLモバイル・社内Pugindo QA",
        "nexSoft — エンタープライズDMS（NexDist / ND6 & Nexchief）",
        "Ideaco – BNI — 機密ケーススタディ：QA＆データエンジニアリング（Maverick ODS）",
      ],
    },
    "bab-07-epilogue": {
      chapterNumber: "第07章",
      title: "次なる章へ",
      subtitle: "すべてのリリースに信頼を築く",
      period: "将来ビジョン",
      sectionName: "エピローグ",
      quote: "品質とはバグを見つけることだけではなく、ソフトウェア開発の全工程に信頼を築くことです。",
      paragraphs: [
        "旅はこれからも続きます。大学での情報システム学、基盤運用、銀行データ検証、そしてクロスプラットフォーム自動化を経て、ソフトウェア品質工学への情熱はさらに深まっています。",
      ],
      goals: [
        { title: "ソフトウェア品質工学", description: "要件定義からリリース後検証まで一貫した品質プロセスを実践。" },
        { title: "持続可能なテスト自動化", description: "Playwright・TypeScript POM・CI/CD連携による継続的テストを推進。" },
        { title: "フルスタックQA視点", description: "API・性能・データ検証とReact/Vue/Spring Boot/Node.jsの知見を統合。" },
      ],
    },
  },
  ko: {
    cover: { chapterNumber: "표지", title: "나의 커리어 여정", period: "2023 – 현재" },
    "bab-01-opener": { chapterNumber: "01장", title: "여정의 시작", subtitle: "정보시스템학 전공 기반", sectionName: "챕터 시작" },
    "bab-01-transition": { chapterNumber: "01장", title: "강의실에서 실무 현장으로", subtitle: "기초 역량과 커리어 전환", sectionName: "전환점" },
    "bab-02-opener": { chapterNumber: "02장", title: "첫 실무 경험", subtitle: "엔터프라이즈 인프라 안정성 수호", period: "2023.06 – 2023.12", sectionName: "챕터 시작" },
    "bab-02-detail": { chapterNumber: "02장", period: "2023.06 – 2023.12", sectionName: "경력 상세" },
    "bab-03-opener": { chapterNumber: "03장", title: "QA & 데이터 엔지니어링", subtitle: "은행 환경에서의 정밀한 품질 검증", period: "2023.12 – 2024.07", sectionName: "챕터 시작" },
    "bab-03-detail": { chapterNumber: "03장", period: "2023.12 – 2024.07", sectionName: "경력 상세" },
    "bab-04-opener": { chapterNumber: "04장", title: "소프트웨어 품질 보증", subtitle: "엔터프라이즈 애플리케이션 종합 테스트", period: "2024.08 – 2025.04", sectionName: "챕터 시작" },
    "bab-04-detail": { chapterNumber: "04장", period: "2024.08 – 2025.04", sectionName: "경력 상세" },
    "bab-05-opener": { chapterNumber: "05장", title: "엔터프라이즈 품질 엔지니어링", subtitle: "웹·Android/iOS·API 및 모던 자동화", period: "2025.04 – 현재", sectionName: "챕터 시작" },
    "bab-05-detail": { chapterNumber: "05장", period: "2025.04 – 현재", sectionName: "경력 상세" },
    "bab-06-opener": {
      chapterNumber: "06장",
      title: "프로젝트 쇼케이스",
      subtitle: "실제 시스템별 QA 검증 기록",
      period: "프로젝트 아카이브",
      sectionName: "쇼케이스 소개",
      quote: "모든 프로젝트는 소중한 배움을 남깁니다 — 비즈니스 리스크 파악부터 근거 있는 품질 검증까지.",
      paragraphs: [
        "이 챕터에서는 실제 참여한 엔터프라이즈 시스템을 캐릭터 가이드 형식으로 소개합니다. 제품 맥락, QA 담당 범위, 정상/예외 테스트 시나리오, 사용 도구 및 검증 결과를 정리했습니다.",
        "모든 시각 자료는 보안 기준에 따라 정제되었으며 계정 정보, 고객 데이터, 내부 은행 화면은 포함하지 않습니다.",
      ],
      highlights: [
        "Pusat Gadai Indonesia — 공식 웹사이트, GAOL 모바일 및 내부 Pugindo QA",
        "nexSoft — 엔터프라이즈 유통 관리 시스템 (NexDist / ND6 & Nexchief)",
        "Ideaco – BNI — 기밀 사례 연구: QA & 데이터 엔지니어링 (Maverick ODS)",
      ],
    },
    "bab-07-epilogue": {
      chapterNumber: "07장",
      title: "다음 챕터로",
      subtitle: "모든 소프트웨어 릴리스에 신뢰를 더하다",
      period: "비전과 목표",
      sectionName: "에필로그",
      quote: "품질은 단순히 버그를 찾는 것을 넘어 소프트웨어 엔지니어링의 모든 단계에 신뢰를 구축하는 일입니다.",
      paragraphs: [
        "여정은 계속됩니다. 정보시스템학 기초와 인프라 지원에서 은행 데이터 검증, 크로스 플랫폼 자동화에 이르기까지 모든 챕터가 소프트웨어 품질 엔지니어링에 대한 헌신을 깊게 만들었습니다.",
      ],
      goals: [
        { title: "소프트웨어 품질 엔지니어링", description: "요구사항 설계부터 릴리스 후 검증까지 전 과정에 품질 문화를 내재화." },
        { title: "지속 가능한 테스트 자동화", description: "Playwright, TypeScript POM 아키텍처 및 CI/CD 지속적 테스트 고도화." },
        { title: "풀스택 QA 관점", description: "API·성능·데이터 검증과 React/Vue/Spring Boot/Node.js 이해 결합." },
      ],
    },
  },
};

export interface LocalizableBookData {
  profile: Profile;
  education: Education;
  hardSkills: HardSkillItem[];
  softSkills: SoftSkillItem[];
  experiences: Experience[];
  showcases: ProjectShowcaseData[];
  chapters: Chapter[];
  chapterIndex: ChapterIndexEntry[];
}

export function localizeStorybookContent(
  base: LocalizableBookData,
  locale: SupportedLocale,
): LocalizableBookData {
  if (locale === "id") return base;

  const ui = UI_TEXT[locale];
  const profOverride = PROFILE_LOCALE[locale];

  const profile: Profile = {
    ...base.profile,
    ...profOverride,
  };

  const education: Education = {
    ...base.education,
    degree: EDUCATION_DEGREE[locale],
  };

  const hardSkills: HardSkillItem[] = base.hardSkills.map((item) => {
    const tr = HARD_SKILL_DESC[locale][item.id];
    const catLabel = ui.hardSkills.filters[item.categoryId] || item.categoryLabel;
    return tr
      ? { ...item, categoryLabel: catLabel, description: tr.desc, workExample: tr.work }
      : { ...item, categoryLabel: catLabel };
  });

  const softSkills: SoftSkillItem[] = base.softSkills.map((item) => {
    const tr = SOFT_SKILL_LOCALE[locale][item.id];
    return tr ? { ...item, description: tr.desc, workExample: tr.work } : item;
  });

  const experiences: Experience[] = base.experiences.map((exp) => {
    const tr = EXPERIENCE_LOCALE[locale][exp.id];
    return tr
      ? {
          ...exp,
          periodLabel: tr.periodLabel,
          description: tr.description,
          responsibilities: tr.responsibilities,
          learnings: tr.learnings,
          presenterSpeech: tr.presenterSpeech,
        }
      : exp;
  });

  const showcases: ProjectShowcaseData[] = base.showcases.map((sc) => {
    const tr = SHOWCASE_LOCALE[locale][sc.id];
    if (!tr) return sc;
    return {
      ...sc,
      sectionName: tr.sectionName ?? sc.sectionName,
      period: tr.period ?? sc.period,
      title: tr.title ?? sc.title,
      subtitle: tr.subtitle ?? sc.subtitle,
      presenterSpeech: tr.presenterSpeech ?? sc.presenterSpeech,
      presenterNote: tr.presenterNote ?? sc.presenterNote,
      overview: tr.overview ?? sc.overview,
      businessContext: tr.businessContext ?? sc.businessContext,
      disclaimer: tr.disclaimer ?? sc.disclaimer,
      responsibilities: tr.responsibilities ?? sc.responsibilities,
      modulesTested: tr.modulesTested ?? sc.modulesTested,
      positiveScenarios: tr.positiveScenarios ?? sc.positiveScenarios,
      negativeScenarios: tr.negativeScenarios ?? sc.negativeScenarios,
      defectPolicy: tr.defectPolicy ?? sc.defectPolicy,
      results: tr.results ?? sc.results,
      learnings: tr.learnings ?? sc.learnings,
      nextHint: tr.nextHint ?? sc.nextHint,
      confidentialSteps: tr.confidentialSteps ?? sc.confidentialSteps,
      externalLink:
        sc.externalLink && tr.externalLabel
          ? { ...sc.externalLink, label: tr.externalLabel }
          : sc.externalLink,
      mobileAppMeta:
        sc.mobileAppMeta && tr.publicFeatures
          ? { ...sc.mobileAppMeta, publicFeatures: tr.publicFeatures }
          : sc.mobileAppMeta,
    };
  });

  const chapters: Chapter[] = base.chapters.map((ch) => {
    const tr = CHAPTER_TEXT[locale][ch.id];
    if (!tr) return ch;
    return {
      ...ch,
      chapterNumber: tr.chapterNumber ?? ch.chapterNumber,
      title: tr.title ?? ch.title,
      subtitle: tr.subtitle ?? ch.subtitle,
      period: tr.period ?? ch.period,
      pageContent: {
        ...ch.pageContent,
        sectionName: tr.sectionName ?? ch.pageContent.sectionName,
        quote: tr.quote ?? ch.pageContent.quote,
        paragraphs: tr.paragraphs ?? ch.pageContent.paragraphs,
        highlights: tr.highlights ?? ch.pageContent.highlights,
        closingTransition: tr.closingTransition ?? ch.pageContent.closingTransition,
        nextChapterHint: tr.nextChapterHint ?? ch.pageContent.nextChapterHint,
        goals: tr.goals ?? ch.pageContent.goals,
      },
    };
  });

  const chapterIndex: ChapterIndexEntry[] = base.chapterIndex.map((entry) => {
    if (entry.id === "book-hero") return { ...entry, chapterNumber: ui.hero.chapterNumber, title: ui.nav.hero, period: ui.hero.period };
    if (entry.id === "book-about") return { ...entry, chapterNumber: ui.about.chapterNumber, title: ui.nav.about, period: ui.about.period };
    if (entry.id === "book-skills") return { ...entry, chapterNumber: ui.hardSkills.chapterNumber, title: ui.hardSkills.chapterNumber, period: ui.hardSkills.period };
    if (entry.id === "book-soft-skills") return { ...entry, chapterNumber: ui.softSkills.chapterNumber, title: ui.softSkills.chapterNumber, period: ui.softSkills.period };
    if (entry.id === "book-certifications") return { ...entry, chapterNumber: ui.certifications.chapterNumber, title: ui.nav.certifications, period: ui.certifications.sectionName };
    if (entry.id === "book-contact") return { ...entry, chapterNumber: ui.contact.chapterNumber, title: ui.nav.contact, period: ui.contact.period };
    const chTr = CHAPTER_TEXT[locale][entry.id];
    if (chTr) {
      return {
        ...entry,
        chapterNumber: chTr.chapterNumber ?? entry.chapterNumber,
        title: chTr.title ?? entry.title,
        period: chTr.period ?? entry.period,
      };
    }
    return entry;
  });

  return {
    profile,
    education,
    hardSkills,
    softSkills,
    experiences,
    showcases,
    chapters,
    chapterIndex,
  };
}
