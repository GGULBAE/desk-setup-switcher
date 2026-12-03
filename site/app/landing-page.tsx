"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { releasePresentation } from "../lib/release-copy.mjs";

const repositoryURL = "https://github.com/GGULBAE/desk-setup-switcher";
const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const publicAssetPath = (path: string) => `${siteBasePath}${path}`;

const content = {
  en: {
    languageName: "English",
    switchLabel: "Language",
    skipLabel: "Skip to content",
    homeLabel: "Desk Setup Switcher home",
    nav: [
      ["How it works", "flow"],
      ["Gallery", "gallery"],
      ["Support", "support"],
      ["Privacy", "privacy"],
      ["FAQ", "faq"],
    ],
    title: "Save the settings you use at each desk.",
    summary: "Keep sound and keyboard settings in local profiles. Review what will change, then apply from your Mac menu bar.",
    badges: ["Local only", "No account", "No cloud", "No auto-switching"],
    github: "View source on GitHub",
    heroAlt: "Example menu bar showing the profile matching the current Mac and other saved profiles",
    scopeLabel: "Current profile scope",
    scopeTitle: "Sound + Keyboard",
    scopeItems: [
      "Output device, volume, and mute",
      "Input device and volume",
      "Key repeat speed and repeat delay",
    ],
    scopeNote: "Seven settings · no Display, Network, or automatic switching",
    proof: "Example profiles · v0.1.0 candidate",
    flowEyebrow: "One decision at a time",
    flowTitle: "Switch between home and work",
    flowSummary: "Use speakers at home and a headset microphone at work. Save a profile for each desk with its own volume and key repeat settings.",
    steps: [
      {
        number: "01",
        title: "Capture",
        body: "Read the Mac’s current Sound and available Keyboard values into a local profile. Capture itself changes nothing.",
      },
      {
        number: "02",
        title: "Edit",
        body: "Name the profile and set any available values across the seven current settings. Missing values stay absent.",
      },
      {
        number: "03",
        title: "Review & Apply",
        body: "Inspect planned changes, omissions, and risk. The Mac changes only after the separate Apply Profile or Apply Available Settings confirmation.",
      },
    ],
    galleryTitle: "Edit your profile and review what changes",
    gallerySummary: "Set the values you want to keep, then check the items you want to apply this time.",
    galleryProof: "Example profiles · v0.1.0 candidate",
    galleryItems: [
      {
        title: "Edit a profile",
        body: "Choose the settings to keep for this desk.",
        image: "/gallery/beta-profile-editor.png",
        alt: "Profile editor showing output device, volume, and key repeat speed",
        width: 1560,
        height: 1120,
      },
      {
        title: "Review before applying",
        body: "Compare current and target values and choose what to change. If a saved audio device is missing, choose a connected device for this apply.",
        image: "/gallery/beta-apply-review.png",
        alt: "Apply preview with checkboxes and before-and-after output values",
        width: 1240,
        height: 880,
      },
    ],
    supportEyebrow: "Honest support boundary",
    supportTitle: "Two areas. Evidence shown plainly.",
    supportSummary:
      "Sound retains read-only group evidence on Apple Silicon. Keyboard capture/apply/rollback remains deterministic mock evidence; no live repeat mutation has been hardware verified. Display is dormant legacy profile data.",
    capabilities: [
      {
        name: "Sound",
        items: "Output device, volume, and mute; input device and volume. Selecting an input device does not record audio.",
        evidence: "Current-source group live-read · apply/rollback mock-only",
      },
      {
        name: "Keyboard",
        items: "Key repeat speed and repeat delay. Keyboard brightness is legacy profile data only and is never captured or applied.",
        evidence: "Experimental · deterministic mock-only · no live mutation",
      },
    ],
    safetyEyebrow: "Safety before speed",
    safetyTitle: "Apply starts from a fresh plan.",
    safetyBody:
      "The app reads current state again immediately before execution. If the reviewed plan is stale, it changes nothing and returns to review. After execution begins, completed operations use the adapter rollback contract when a later fatal failure requires recovery; rollback remains best-effort.",
    safetyPoints: [
      "Fresh snapshot before execution",
      "Stale plan rejected before mutation",
      "Itemized success, failure, omission, and rollback result",
    ],
    safetyChoices: ["Review", "Apply explicitly"],
    privacyEyebrow: "Private by architecture",
    privacyTitle: "Your desk profile stays on your Mac.",
    privacyCards: [
      ["No outbound app service", "No account, sync server, updater, product analytics, ads, or telemetry path."],
      ["No automatic Capture prompt", "Capture does not request Location, microphone, or Input Monitoring access."],
      ["Review before sharing", "Exports can contain device labels, stable identifiers, and dormant legacy data. Review and redact them before sharing."],
    ],
    hostingNote:
      "This project code sets no cookies and contains no project analytics or client-side tracking. Its hosting provider still processes requests and may retain aggregate operational metrics.",
    installEyebrow: "Install",
    installSteps: [
      "Download the unsigned DMG and checksum from the canonical GitHub Release.",
      "Verify SHA-256, open the DMG, and drag Desk Setup Switcher to Applications.",
      "After the first blocked launch, use Privacy & Security → Open Anyway once. Never disable Gatekeeper.",
    ],
    faqEyebrow: "FAQ",
    faqTitle: "Know the boundary before you install.",
    faqs: [
      ["Is the app free?", "Yes. Desk Setup Switcher is free. You can support development through GitHub Sponsors."],
      ["Does it switch profiles automatically?", "No. Capture reads, Edit changes a draft, Review explains, and only Apply can start a system change."],
      ["Which settings can a profile save?", "Output device, output volume, output mute, input device, input volume, key repeat speed, and repeat delay. Display, keyboard brightness, pointer, scrolling, function-key, and Network settings are not current features."],
      ["Why is keyboard brightness missing?", "Keyboard brightness is preserved only as dormant legacy profile data. The app never captures, edits, or applies it."],
      ["Why are Display settings missing?", "Display values can remain in older profile JSON for compatibility, but the app never captures, edits, or applies them."],
      ["Is Intel supported?", "Not in the initial beta. The build contains an x86_64 slice, but physical Intel install and runtime verification are still missing."],
    ],
    contributeTitle: "Help and support",
    sponsor: "Support development on GitHub Sponsors",
    contribute: "Contributing guide",
    security: "Security reporting",
    userGuide: "User guide",
    userGuidePath: "docs/guides/USER-GUIDE.md",
    supportMatrix: "Support matrix",
    supportHelp: "Support",
    privacyPolicy: "Privacy policy",
    source: "Source",
    license: "MIT License",
    footer: "No project-set cookies. No project analytics. No client-side tracking.",
  },
  ko: {
    languageName: "한국어",
    switchLabel: "언어",
    skipLabel: "본문으로 건너뛰기",
    homeLabel: "Desk Setup Switcher 홈",
    nav: [
      ["사용 흐름", "flow"],
      ["화면 보기", "gallery"],
      ["지원 범위", "support"],
      ["개인정보", "privacy"],
      ["자주 묻는 질문", "faq"],
    ],
    title: "책상마다 쓰는 Mac 설정을 프로필로.",
    summary: "사운드와 키보드 설정을 로컬 프로필에 저장하세요. 메뉴 막대에서 바뀔 항목을 확인하고 적용할 수 있습니다.",
    badges: ["로컬 전용", "계정 없음", "클라우드 없음", "자동 전환 없음"],
    github: "GitHub에서 소스 보기",
    heroAlt: "현재 Mac과 일치하는 프로필과 다른 저장 프로필을 보여 주는 예시 메뉴 막대",
    scopeLabel: "현재 프로필 범위",
    scopeTitle: "사운드 + 키보드",
    scopeItems: [
      "출력 기기, 음량, 소리 끔",
      "입력 기기와 음량",
      "키 반복 속도와 반복 지연 시간",
    ],
    scopeNote: "일곱 가지 설정 종류 · 디스플레이·네트워크·자동 전환 없음",
    proof: "예시 프로필 · v0.1.0 후보",
    flowEyebrow: "한 번에 하나의 결정",
    flowTitle: "집과 회사에서 같은 Mac을 쓸 때",
    flowSummary: "집에서는 스피커를, 회사에서는 헤드셋 마이크를 써 보세요. 책상마다 음량과 키 반복 설정을 따로 저장할 수 있습니다.",
    steps: [
      {
        number: "01",
        title: "캡처",
        body: "현재 Mac의 사운드와 사용 가능한 키보드 값을 로컬 프로필로 읽습니다. 캡처 자체는 어떤 설정도 바꾸지 않습니다.",
      },
      {
        number: "02",
        title: "편집",
        body: "프로필 이름과 일곱 가지 현재 설정 중 사용할 수 있는 값을 정합니다. 없는 값은 임의로 만들지 않습니다.",
      },
      {
        number: "03",
        title: "검토 후 적용",
        body: "변경 계획, 제외 항목, 위험을 먼저 확인합니다. 별도의 프로필 적용 또는 사용 가능한 설정 적용을 눌러야 Mac이 바뀝니다.",
      },
    ],
    galleryTitle: "프로필을 편집하고 바뀔 항목 확인하기",
    gallerySummary: "원하는 값을 저장하고, 적용 화면에서 이번에 바꿀 항목만 고를 수 있습니다.",
    galleryProof: "예시 프로필 · v0.1.0 후보",
    galleryItems: [
      {
        title: "프로필 편집",
        body: "이 책상에서 사용할 설정과 값을 골라 저장합니다.",
        image: "/gallery/beta-profile-editor.png",
        alt: "출력 기기, 음량, 키 반복 속도가 표시된 프로필 편집 화면",
        width: 1560,
        height: 1120,
      },
      {
        title: "적용 전 검토",
        body: "현재 값과 목표 값을 비교해 이번에 바꿀 항목을 고릅니다. 저장한 오디오 기기가 연결되어 있지 않으면 이번 적용에 쓸 기기를 고를 수 있습니다.",
        image: "/gallery/beta-apply-review.png",
        alt: "체크박스와 변경 전후 출력 값이 표시된 적용 검토 화면",
        width: 1240,
        height: 880,
      },
    ],
    supportEyebrow: "정직한 지원 경계",
    supportTitle: "두 가지 영역, 검증 수준까지 그대로.",
    supportSummary:
      "사운드는 Apple Silicon 읽기 전용 그룹 증거를 유지합니다. 키보드 Capture·적용·되돌리기는 결정론적 모의 증거만 있으며, 실제 반복 변경은 하드웨어에서 검증되지 않았습니다. 디스플레이는 비활성 과거 프로필 데이터입니다.",
    capabilities: [
      {
        name: "사운드",
        items: "출력 기기, 음량, 소리 끔과 입력 기기, 음량. 입력 기기 선택은 소리를 녹음하지 않습니다.",
        evidence: "현재 소스 그룹 실기 읽기 · 적용/되돌리기 모의 검증",
      },
      {
        name: "키보드",
        items: "키 반복 속도와 반복 지연 시간. 키보드 밝기는 이전 프로필 호환 데이터로만 보존하며 캡처하거나 적용하지 않습니다.",
        evidence: "실험적 · 결정론적 모의 검증만 · 실제 변경 없음",
      },
    ],
    safetyEyebrow: "속도보다 안전",
    safetyTitle: "적용은 최신 계획에서 시작합니다.",
    safetyBody:
      "앱은 실행 직전에 현재 상태를 다시 읽습니다. 검토한 계획이 오래되었으면 아무것도 바꾸지 않고 검토 화면으로 돌아갑니다. 실행을 시작한 뒤 치명적 실패가 발생하면 완료된 작업에 adapter rollback 계약을 사용하며, 복구는 최선을 다해 시도합니다.",
    safetyPoints: [
      "실행 직전 새 스냅샷",
      "변경 전 오래된 계획 중단",
      "성공·실패·제외·롤백 결과를 항목별 표시",
    ],
    safetyChoices: ["다시 검토", "명시적으로 적용"],
    privacyEyebrow: "구조부터 개인정보 보호",
    privacyTitle: "책상 프로필은 내 Mac에만 남습니다.",
    privacyCards: [
      ["앱의 외부 서비스 없음", "계정, 동기화 서버, 업데이터, 제품 분석, 광고, 텔레메트리 경로가 없습니다."],
      ["Capture 자동 권한 요청 없음", "Capture는 위치, 마이크 또는 입력 모니터링 권한을 요청하지 않습니다."],
      ["공유 전 직접 검토", "내보내기에는 기기 이름, 안정 식별자, 사용하지 않는 과거 데이터가 남을 수 있습니다. 공유 전에 확인하고 가리세요."],
    ],
    hostingNote:
      "이 프로젝트 코드는 쿠키, 프로젝트 분석, 클라이언트 추적을 넣지 않습니다. 다만 호스팅 제공자는 요청을 처리하고 집계된 운영 지표를 보관할 수 있습니다.",
    installEyebrow: "설치",
    installSteps: [
      "공식 GitHub 릴리스에서 미서명 DMG와 체크섬을 내려받습니다.",
      "SHA-256을 확인하고 DMG를 연 뒤 앱을 응용 프로그램으로 옮깁니다.",
      "최초 실행이 차단되면 개인정보 보호 및 보안 → 그래도 열기를 한 번 사용합니다. Gatekeeper는 끄지 마세요.",
    ],
    faqEyebrow: "자주 묻는 질문",
    faqTitle: "설치 전에 경계를 확인하세요.",
    faqs: [
      ["앱은 무료인가요?", "네. Desk Setup Switcher는 무료입니다. GitHub Sponsors에서 자율적으로 개발을 후원할 수 있습니다."],
      ["프로필이 자동으로 전환되나요?", "아니요. Capture는 읽고, Edit은 초안을 바꾸고, Review는 설명합니다. 시스템 변경은 Apply에서만 시작할 수 있습니다."],
      ["프로필에 어떤 설정을 저장하나요?", "출력 기기, 출력 음량, 출력 소리 끔, 입력 기기, 입력 음량, 키 반복 속도, 반복 지연 시간입니다. 디스플레이·키보드 밝기·포인터·스크롤·기능 키·네트워크 설정은 현재 기능이 아닙니다."],
      ["키보드 밝기가 보이지 않는 이유는 무엇인가요?", "키보드 밝기는 이전 프로필 호환 데이터로만 비활성 보존합니다. 앱은 이를 캡처·편집·적용하지 않습니다."],
      ["디스플레이 설정이 보이지 않는 이유는 무엇인가요?", "이전 프로필 JSON의 디스플레이 값은 호환성을 위해 남을 수 있지만 앱은 이를 캡처·편집·적용하지 않습니다."],
      ["Intel Mac도 지원하나요?", "초기 베타에서는 지원하지 않습니다. x86_64 빌드는 포함하지만 실제 Intel 설치·실행 검증이 없습니다."],
    ],
    contributeTitle: "도움말과 후원",
    sponsor: "GitHub Sponsors로 개발 후원하기",
    contribute: "기여 가이드",
    security: "보안 신고",
    userGuide: "사용 가이드",
    userGuidePath: "docs/guides/USER-GUIDE.ko.md",
    supportMatrix: "지원표",
    supportHelp: "일반 지원",
    privacyPolicy: "개인정보 처리방침",
    source: "소스",
    license: "MIT 라이선스",
    footer: "프로젝트가 설정하는 쿠키 없음. 프로젝트 분석 없음. 클라이언트 추적 없음.",
  },
} as const;

type Language = keyof typeof content;

export function LandingPage({ releaseURL }: { releaseURL: string | null }) {
  const [language, setLanguage] = useState<Language>("en");
  const text = content[language];
  const release = releasePresentation(language, releaseURL !== null);

  useEffect(() => {
    document.documentElement.lang = language;
  }, [language]);

  return (
    <div className="site-shell" lang={language}>
      <a className="skip-link" href="#main-content">
        {text.skipLabel}
      </a>
      <header className="site-header">
        <a className="brand" href="#top" aria-label={text.homeLabel}>
          <Image src={publicAssetPath("/app-icon.svg")} alt="" width={30} height={30} unoptimized />
          <span>Desk Setup Switcher</span>
        </a>
        <nav className="primary-nav" aria-label={language === "en" ? "Primary" : "주요 메뉴"}>
          {text.nav.map(([label, target]) => (
            <a key={target} href={`#${target}`}>
              {label}
            </a>
          ))}
        </nav>
        <div className="language-switch" role="group" aria-label={text.switchLabel}>
          {(["en", "ko"] as const).map((key) => (
            <button
              key={key}
              type="button"
              lang={key}
              aria-pressed={language === key}
              onClick={() => setLanguage(key)}
            >
              {key === "en" ? "EN" : "한국어"}
            </button>
          ))}
        </div>
      </header>

      <main id="main-content" tabIndex={-1}>
        <section className="hero section-wrap" id="top">
          <div className="hero-copy">
            <p className="eyebrow">{release.eyebrow}</p>
            <h1>{text.title}</h1>
            <p className="hero-summary">{text.summary}</p>
            <ul className="trust-list" aria-label={language === "en" ? "Privacy promises" : "개인정보 보호 원칙"}>
              {text.badges.map((badge) => (
                <li key={badge}>{badge}</li>
              ))}
            </ul>
            <div className="hero-actions">
              {releaseURL ? (
                <a className="primary-action" href={releaseURL}>
                  {release.actionLabel}
                </a>
              ) : (
                <span className="release-status" aria-disabled="true">
                  {release.actionLabel}
                </span>
              )}
              <a className={releaseURL ? "secondary-action" : "primary-action"} href={repositoryURL}>
                {text.github}
              </a>
            </div>
          </div>
          <div className="product-stage" aria-label={language === "en" ? "Current product scope" : "현재 제품 범위"}>
            <div className="stage-glow" />
            <figure className="current-capture">
              <Image
                src={publicAssetPath("/gallery/beta-menu-bar.png")}
                alt={text.heroAlt}
                width={736}
                height={1100}
                priority
                unoptimized
              />
              <figcaption className="proof-note">{text.proof}</figcaption>
            </figure>
            <article className="scope-card">
              <p className="scope-label">{text.scopeLabel}</p>
              <h2>{text.scopeTitle}</h2>
              <ul>
                {text.scopeItems.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="scope-note">{text.scopeNote}</p>
            </article>
          </div>
        </section>

        <section className="flow-section section-wrap" id="flow">
          <div className="section-heading">
            <p className="eyebrow">{text.flowEyebrow}</p>
            <h2>{text.flowTitle}</h2>
            <p>{text.flowSummary}</p>
          </div>
          <div className="flow-grid">
            {text.steps.map((step) => (
              <article className="flow-card" key={step.number}>
                <span className="step-number">{step.number}</span>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gallery-section" id="gallery" aria-labelledby="gallery-title">
          <div className="section-wrap">
            <div className="gallery-heading">
              <div className="section-heading">
                <h2 id="gallery-title">{text.galleryTitle}</h2>
                <p>{text.gallerySummary}</p>
              </div>
              <p className="gallery-proof">{text.galleryProof}</p>
            </div>

            <div className="gallery-grid">
              {text.galleryItems.map((item) => (
                <figure className="gallery-card" key={item.image}>
                  <div className="gallery-frame">
                    <Image
                      src={publicAssetPath(item.image)}
                      alt={item.alt}
                      width={item.width}
                      height={item.height}
                      unoptimized
                    />
                  </div>
                  <figcaption>
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        <section className="support-section" id="support">
          <div className="section-wrap support-inner">
            <div className="section-heading light-heading">
              <p className="eyebrow">{text.supportEyebrow}</p>
              <h2>{text.supportTitle}</h2>
              <p>{text.supportSummary}</p>
            </div>
            <div className="capability-grid">
              {text.capabilities.map((capability) => (
                <article className="capability-card" key={capability.name}>
                  <div className="capability-mark" aria-hidden="true" />
                  <h3>{capability.name}</h3>
                  <p>{capability.items}</p>
                  <span>{capability.evidence}</span>
                </article>
              ))}
            </div>
            <p className="support-note">{release.supportNote}</p>
          </div>
        </section>

        <section className="safety-section section-wrap">
          <div className="safety-copy">
            <p className="eyebrow">{text.safetyEyebrow}</p>
            <h2>{text.safetyTitle}</h2>
            <p>{text.safetyBody}</p>
            <ul className="check-list">
              {text.safetyPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
          <div className="safety-visual" aria-hidden="true">
            <div className="safety-timer">✓</div>
            <div className="safety-line" />
            <div className="safety-choice">
              <span>{text.safetyChoices[0]}</span>
              <span>{text.safetyChoices[1]}</span>
            </div>
          </div>
        </section>

        <section className="privacy-section" id="privacy">
          <div className="section-wrap">
            <div className="section-heading">
              <p className="eyebrow">{text.privacyEyebrow}</p>
              <h2>{text.privacyTitle}</h2>
            </div>
            <div className="privacy-grid">
              {text.privacyCards.map(([title, body], index) => (
                <article key={title}>
                  <span aria-hidden="true">0{index + 1}</span>
                  <h3>{title}</h3>
                  <p>{body}</p>
                </article>
              ))}
            </div>
            <p className="privacy-note">{text.hostingNote}</p>
          </div>
        </section>

        <section className="install-section section-wrap">
          <div className="install-copy">
            <p className="eyebrow">{text.installEyebrow}</p>
            <h2>{release.installTitle}</h2>
            <p>{release.installBody}</p>
            {releaseURL ? (
              <ol>
                {text.installSteps.map((step) => (
                  <li key={step}>{step}</li>
                ))}
              </ol>
            ) : null}
          </div>
        </section>

        <section className="faq-section section-wrap" id="faq">
          <div className="section-heading faq-heading">
            <p className="eyebrow">{text.faqEyebrow}</p>
            <h2>{text.faqTitle}</h2>
          </div>
          <div className="faq-list">
            {text.faqs.map(([question, answer]) => (
              <details key={question}>
                <summary>{question}</summary>
                <p>{answer}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="contribute-section">
          <div className="section-wrap contribute-inner">
            <div>
              <p className="eyebrow">Open source</p>
              <h2>{text.contributeTitle}</h2>
              <p>{release.contributeBody}</p>
            </div>
            <div className="contribute-links">
              <a href={`${repositoryURL}/blob/master/CONTRIBUTING.md`}>{text.contribute}</a>
              <a href={`${repositoryURL}/security/policy`}>{text.security}</a>
              <a href={`${repositoryURL}/blob/master/${text.userGuidePath}`}>{text.userGuide}</a>
              <a href={`${repositoryURL}/blob/master/docs/SUPPORT-MATRIX.md`}>{text.supportMatrix}</a>
              <a href={`${repositoryURL}/blob/master/SUPPORT.md`}>{text.supportHelp}</a>
              <a href={`${repositoryURL}/blob/master/docs/PRIVACY.md`}>{text.privacyPolicy}</a>
              <a href="https://github.com/sponsors/GGULBAE">{text.sponsor}</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer section-wrap">
        <div className="brand footer-brand">
          <Image src={publicAssetPath("/app-icon.svg")} alt="" width={26} height={26} unoptimized />
          <span>Desk Setup Switcher</span>
        </div>
        <p>{text.footer}</p>
        <div>
          <a href={repositoryURL}>{text.source}</a>
          <a href={`${repositoryURL}/blob/master/LICENSE`}>{text.license}</a>
        </div>
      </footer>
    </div>
  );
}
