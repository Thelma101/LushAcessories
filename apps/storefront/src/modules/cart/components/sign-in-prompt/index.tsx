import LocalizedClientLink from "@modules/common/components/localized-client-link"

const SignInPrompt = () => {
  return (
    <div className="flex items-center justify-between gap-6 border border-[#1A1612]/1 bg-[#F7F3EC] px-5 py-4">
      <div>
        <p className="font-display text-lg text-[#1A1612]">
          Already have an account?
        </p>
        <p className="mt-1 text-sm text-[#1A1612]/55">
          Sign in for a smoother checkout.
        </p>
      </div>
      <LocalizedClientLink
        href="/account"
        className="shrink-0 border border-[#1A1612] px-5 py-2.5 text-[11px] uppercase tracking-[0.18em] text-[#1A1612] transition hover:bg-[#1A1612] hover:text-[#F7F3EC]"
        data-testid="sign-in-button"
      >
        Sign in
      </LocalizedClientLink>
    </div>
  )
}

export default SignInPrompt
