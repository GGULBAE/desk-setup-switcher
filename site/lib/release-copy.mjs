const copy = {
  en: {
    holdingEyebrow: "macOS beta candidate",
    publishedEyebrow: "macOS public beta",
    holdingStatus: "Public beta in preparation",
    download: "Download v0.1.0",
    holdingInstallTitle: "Public beta in preparation.",
    holdingInstallBody:
      "There is no supported public download today. The beta will be available on GitHub Releases after SHA-256 verification and clean installs by external testers.",
    publishedInstallTitle: "Download the unsigned public beta.",
    publishedInstallBody:
      "Desk Setup Switcher v0.1.0 is available only from the canonical GitHub Release. It is not Developer ID signed or notarized: verify the published SHA-256, then make the documented one-time Open Anyway decision without disabling Gatekeeper.",
    holdingSupportNote:
      "We’re preparing v0.1.0 for Apple Silicon Macs. Before release, we’ll use the release candidate to test installing, updating, and restoring existing profiles on macOS 14 Sonoma. Intel Mac support is unverified.",
    publishedSupportNote:
      "v0.1.0 support: Apple Silicon on macOS 14 or later. The packaged x86_64 slice is not physical Intel verification, and Intel remains unsupported.",
    holdingContributeBody:
      "Contributions are welcome when they preserve the local-only, explicit-apply, public-API safety boundary. Follow the current SECURITY.md instructions for sensitive reports; private vulnerability reporting must be enabled and tested before release.",
    publishedContributeBody:
      "Contributions are welcome when they preserve the local-only, explicit-apply, public-API safety boundary. Report sensitive issues through the private vulnerability reporting route in SECURITY.md; do not disclose them in a public issue.",
  },
  ko: {
    holdingEyebrow: "macOS 베타 후보",
    publishedEyebrow: "macOS 공개 베타",
    holdingStatus: "공개 베타 준비 중",
    download: "v0.1.0 다운로드",
    holdingInstallTitle: "공개 베타를 준비하고 있습니다.",
    holdingInstallBody:
      "현재 지원되는 공개 다운로드는 없습니다. 다운로드 파일의 SHA-256과 외부 테스터의 새 설치를 검증한 뒤 GitHub Releases에 베타를 올릴 예정이에요.",
    publishedInstallTitle: "미서명 공개 베타를 다운로드하세요.",
    publishedInstallBody:
      "Desk Setup Switcher v0.1.0은 공식 GitHub 릴리스에서만 제공합니다. Developer ID 미서명·미공증 릴리스이므로 공개 SHA-256을 확인한 뒤 Gatekeeper를 끄지 않고 문서화된 그래도 열기 절차를 한 번 수행하세요.",
    holdingSupportNote:
      "v0.1.0은 Apple Silicon Mac용으로 준비하고 있어요. macOS 14 Sonoma에서 출시 후보로 설치, 업데이트, 기존 프로필 복구를 검증한 뒤 공개할 예정이에요. Intel Mac은 아직 검증되지 않았어요.",
    publishedSupportNote:
      "v0.1.0 지원 환경: Apple Silicon 기반 macOS 14 이상. 패키지의 x86_64 slice는 실제 Intel 검증이 아니며 Intel은 지원하지 않습니다.",
    holdingContributeBody:
      "로컬 전용·명시적 적용·공개 API 안전 경계를 지키는 기여를 환영합니다. 민감한 신고는 현재 SECURITY.md 안내를 따르세요. 비공개 취약점 신고 기능은 출시 전에 활성화하고 검증해야 합니다.",
    publishedContributeBody:
      "로컬 전용·명시적 적용·공개 API 안전 경계를 지키는 기여를 환영합니다. 민감한 문제는 SECURITY.md의 비공개 취약점 신고 경로로 제보하고 공개 이슈에 내용을 남기지 마세요.",
  },
};

export function releasePresentation(language, published) {
  const languageCopy = copy[language];
  if (!languageCopy || typeof published !== "boolean") {
    throw new Error("Release presentation requires a supported language and explicit state");
  }
  return Object.freeze({
    eyebrow: published ? languageCopy.publishedEyebrow : languageCopy.holdingEyebrow,
    actionLabel: published ? languageCopy.download : languageCopy.holdingStatus,
    installTitle: published
      ? languageCopy.publishedInstallTitle
      : languageCopy.holdingInstallTitle,
    installBody: published
      ? languageCopy.publishedInstallBody
      : languageCopy.holdingInstallBody,
    supportNote: published
      ? languageCopy.publishedSupportNote
      : languageCopy.holdingSupportNote,
    contributeBody: published
      ? languageCopy.publishedContributeBody
      : languageCopy.holdingContributeBody,
  });
}
