import type { ComponentProps } from "react"
import type { SignIn } from "@clerk/nextjs"

type ClerkAppearance = NonNullable<ComponentProps<typeof SignIn>["appearance"]>

export const relayClerkAppearance: ClerkAppearance = {
  variables: {
    colorPrimary: "#fafafa",
    colorBackground: "#1c1c1c",
    colorDanger: "#f87171",
    borderRadius: "0.625rem",
    fontFamily: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
  },
  elements: {
    rootBox: "w-full max-w-[420px] mx-auto",
    cardBox:
      "w-full max-w-full rounded-xl border border-white/[0.08] bg-[#1c1c1c]/95 shadow-[0_24px_64px_-16px_rgba(0,0,0,0.85)] backdrop-blur-md",
    card: "bg-transparent shadow-none border-0 p-6 sm:p-7 gap-5",
    headerTitle: "text-xl font-semibold tracking-tight text-neutral-50",
    headerSubtitle: "text-sm text-neutral-400",
    socialButtonsBlockButton:
      "h-10 rounded-lg border border-white/10 bg-neutral-900/90 text-sm font-medium text-neutral-100 shadow-none transition-colors hover:border-white/20 hover:bg-neutral-800/90",
    socialButtonsBlockButtonText: "font-medium text-neutral-100",
    socialButtonsProviderIcon: "size-4",
    dividerLine: "bg-white/[0.08]",
    dividerText:
      "text-[11px] font-medium uppercase tracking-wider text-neutral-500",
    formFieldLabel: "text-xs font-medium text-neutral-300",
    formFieldInput:
      "h-10 rounded-lg border border-white/10 bg-[#141414] text-sm text-neutral-100 placeholder:text-neutral-500 shadow-none transition-all focus:border-white/30 focus:ring-2 focus:ring-white/10",
    formFieldInputShowPasswordButton:
      "text-neutral-400 hover:text-neutral-200 focus:ring-0",
    formButtonPrimary:
      "h-10 rounded-lg bg-neutral-100 text-sm font-medium text-neutral-950 shadow-none transition-colors hover:bg-white focus:ring-2 focus:ring-white/20",
    formButtonReset: "text-xs text-neutral-400 hover:text-neutral-200",
    footer:
      "border-t border-white/[0.06] bg-transparent px-6 py-4 rounded-b-xl",
    footerAction: "bg-transparent",
    footerActionText: "text-xs text-neutral-400",
    footerActionLink:
      "text-xs font-medium text-neutral-200 hover:text-white underline-offset-4 hover:underline",
    formFieldErrorText: "text-xs text-red-400",
    alert:
      "rounded-lg border border-red-500/25 bg-red-500/10 text-xs text-red-300",
    alertText: "text-xs text-red-300",
    otpCodeFieldInput:
      "rounded-lg border border-white/15 bg-[#141414] text-neutral-100 focus:border-white/30 focus:ring-2 focus:ring-white/10",
    identityPreview:
      "rounded-lg border border-white/10 bg-neutral-900/70 px-3 py-2",
    identityPreviewText: "text-sm text-neutral-200",
    identityPreviewEditButton:
      "text-xs font-medium text-neutral-200 hover:text-white",
  },
}
