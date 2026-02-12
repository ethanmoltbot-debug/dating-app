"use client";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0B10] text-white">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="flex flex-col gap-12 md:flex-row md:items-center md:justify-between">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
              <span className="h-2 w-2 rounded-full bg-[#FF4FD8]" />
              Wifey Dating
            </div>

            <h1 className="mt-5 text-4xl font-bold leading-tight md:text-6xl">
              A safer, more serious way to date.
            </h1>

            <p className="mt-5 text-base leading-relaxed text-white/70 md:text-lg">
              Photo verification, thoughtful prompts, and a calmer experience —
              built for people who actually want something real.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <a
                href="#download"
                className="inline-flex items-center justify-center rounded-xl bg-[#FF1744] px-5 py-3 text-sm font-semibold text-white hover:bg-[#E01535]"
              >
                Get the app
              </a>
              <a
                href="#how-it-works"
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                How it works
              </a>
            </div>

            <div className="mt-6 text-xs text-white/50">
              Admin?{" "}
              <a className="underline" href="/admin">
                Sign in here
              </a>
            </div>
          </div>

          <div className="w-full max-w-md">
            <div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-white/5 p-5 shadow-2xl">
              <div className="rounded-2xl bg-[#0B0B10] p-5">
                <div className="text-sm font-semibold text-white/90">
                  Why Wifey
                </div>
                <ul className="mt-4 space-y-3 text-sm text-white/70">
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#7C3AED]" />
                    Photo verification to keep things real
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#FF4FD8]" />
                    Better prompts, better conversations
                  </li>
                  <li className="flex gap-3">
                    <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#63B3ED]" />
                    A calmer pace — less noise, more intent
                  </li>
                </ul>

                <div className="mt-6 rounded-xl border border-white/10 bg-white/5 p-4">
                  <div className="text-xs font-semibold text-white/80">
                    Note
                  </div>
                  <div className="mt-1 text-xs text-white/60">
                    Replace the download buttons below with your real App Store
                    link when you’re ready.
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div id="how-it-works" className="mt-16 border-t border-white/10 pt-12">
          <h2 className="text-2xl font-bold">How it works</h2>
          <div className="mt-6 grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-semibold">
                1) Create your profile
              </div>
              <div className="mt-2 text-sm text-white/70">
                Add photos and prompts that actually say something.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-semibold">2) Verify your photo</div>
              <div className="mt-2 text-sm text-white/70">
                Quick selfie check helps keep the community safe.
              </div>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
              <div className="text-sm font-semibold">3) Match + chat</div>
              <div className="mt-2 text-sm text-white/70">
                Focused conversations, less spam, better dates.
              </div>
            </div>
          </div>
        </div>

        <div id="download" className="mt-16 border-t border-white/10 pt-12">
          <h2 className="text-2xl font-bold">Download</h2>
          <p className="mt-3 text-sm text-white/70">
            Add your App Store link here once your new bundle id app is ready.
          </p>
          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-3 text-sm font-semibold text-[#0B0B10] hover:bg-white/90"
            >
              App Store (coming soon)
            </a>
            <a
              href="#"
              className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              TestFlight (coming soon)
            </a>
          </div>
        </div>

        <div className="mt-16 border-t border-white/10 pt-8 text-xs text-white/40">
          © {new Date().getFullYear()} Wifey
        </div>
      </div>
    </div>
  );
}
