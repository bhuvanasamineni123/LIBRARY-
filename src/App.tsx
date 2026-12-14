import { FormEvent, useState } from "react";

const DEMO_USERNAME = "user";
const DEMO_PASSWORD = "password";

function EyeIcon({ hidden }: { hidden: boolean }) {
  return hidden ? (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path strokeLinecap="round" d="M3 3l18 18M10.6 10.7a2 2 0 002.7 2.7M9.9 4.2A10.7 10.7 0 0112 4c5.2 0 8.7 4.6 9 5a1.7 1.7 0 010 2 16.7 16.7 0 01-2.1 2.5M6.6 6.6A15.5 15.5 0 003 10a1.7 1.7 0 000 2c.3.4 3.8 5 9 5a9.7 9.7 0 003.1-.5" />
    </svg>
  ) : (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
    >
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M3 10a1.7 1.7 0 000 2c.3.4 3.8 5 9 5s8.7-4.6 9-5a1.7 1.7 0 000-2c-.3-.4-3.8-5-9-5s-8.7 4.6-9 5z"
      />
      <circle cx="12" cy="11" r="2.5" />
    </svg>
  );
}

export default function App() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (username === DEMO_USERNAME && password === DEMO_PASSWORD) {
      setError("");
      setIsLoggedIn(true);
      return;
    }

    setError("The username or password you entered is incorrect.");
  }

  if (isLoggedIn) {
    return (
      <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#f1f4ed] px-6 py-12 text-[#173b2b]">
        <div className="absolute -left-24 top-[-8rem] h-80 w-80 rounded-full bg-[#d9e7d4]" />
        <div className="absolute -bottom-40 -right-24 h-96 w-96 rounded-full border-[72px] border-[#e3c988]/35" />

        <section className="relative z-10 w-full max-w-2xl rounded-[2rem] border border-white/80 bg-white/80 px-8 py-16 text-center shadow-[0_28px_80px_rgba(23,59,43,0.13)] backdrop-blur-sm sm:px-16 sm:py-20">
          <div className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full bg-[#173b2b] text-white shadow-lg shadow-[#173b2b]/20">
            <svg
              aria-hidden="true"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="2"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12.5l4 4L19 7" />
            </svg>
          </div>
          <p className="mb-4 text-xs font-bold tracking-[0.25em] text-[#6f866e] uppercase">
            Sign in successful
          </p>
          <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#173b2b] sm:text-6xl">
            WELCOME USER
          </h1>
          <p className="mx-auto mt-6 max-w-md text-base leading-7 text-[#5e7065]">
            You&apos;re all signed in and ready to continue.
          </p>
          <button
            type="button"
            onClick={() => {
              setIsLoggedIn(false);
              setPassword("");
            }}
            className="mt-10 rounded-full border border-[#c9d4c9] px-6 py-3 text-sm font-semibold text-[#173b2b] transition hover:border-[#173b2b] hover:bg-[#173b2b] hover:text-white"
          >
            Sign out
          </button>
        </section>
      </main>
    );
  }

  return (
    <main className="grid min-h-screen bg-[#f5f4ef] text-[#183a2a] lg:grid-cols-[1.05fr_0.95fr]">
      <section className="relative hidden overflow-hidden bg-[#183a2a] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
        <div className="absolute -right-32 -top-28 h-[28rem] w-[28rem] rounded-full border-[95px] border-[#315744]" />
        <div className="absolute -bottom-40 -left-28 h-[31rem] w-[31rem] rounded-full bg-[#d9bb70]" />
        <div className="absolute bottom-20 left-52 h-44 w-44 rounded-full bg-[#f0e9d7]/10 backdrop-blur-sm" />

        <a href="#" className="relative z-10 flex w-fit items-center gap-3" aria-label="North home">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#e0c174] text-[#183a2a]">
            <span className="text-lg font-black">N</span>
          </span>
          <span className="text-lg font-semibold tracking-[-0.02em]">North</span>
        </a>

        <div className="relative z-10 max-w-lg pb-8">
          <p className="mb-5 text-xs font-semibold tracking-[0.22em] text-[#e0c174] uppercase">
            Your space, your way
          </p>
          <h2 className="text-5xl font-medium leading-[1.08] tracking-[-0.045em] xl:text-6xl">
            Good to see you again.
          </h2>
          <p className="mt-6 max-w-md text-base leading-7 text-white/65">
            Sign in to pick up where you left off and keep moving forward.
          </p>
        </div>
      </section>

      <section className="flex min-h-screen items-center justify-center px-6 py-12 sm:px-12">
        <div className="w-full max-w-md">
          <div className="mb-14 flex items-center gap-3 lg:hidden">
            <span className="grid h-10 w-10 place-items-center rounded-xl bg-[#183a2a] text-[#e0c174]">
              <span className="text-lg font-black">N</span>
            </span>
            <span className="text-lg font-semibold">North</span>
          </div>

          <div className="mb-10">
            <p className="mb-3 text-xs font-bold tracking-[0.2em] text-[#79907d] uppercase">
              Welcome back
            </p>
            <h1 className="text-4xl font-semibold tracking-[-0.04em] text-[#183a2a] sm:text-5xl">
              Sign in
            </h1>
            <p className="mt-4 text-base leading-7 text-[#68786e]">
              Enter your details below to access your account.
            </p>
          </div>

          <form className="space-y-6" onSubmit={handleSubmit} noValidate>
            <div>
              <label htmlFor="username" className="mb-2.5 block text-sm font-semibold">
                Username
              </label>
              <input
                id="username"
                name="username"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(event) => {
                  setUsername(event.target.value);
                  setError("");
                }}
                placeholder="Enter your username"
                className="h-14 w-full rounded-xl border border-[#d5dad3] bg-white px-4 text-base text-[#183a2a] shadow-sm transition placeholder:text-[#a0aaa2] hover:border-[#aebaae] focus:border-[#183a2a] focus:outline-none focus:ring-4 focus:ring-[#183a2a]/8"
              />
            </div>

            <div>
              <label htmlFor="password" className="mb-2.5 block text-sm font-semibold">
                Password
              </label>
              <div className="relative">
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => {
                    setPassword(event.target.value);
                    setError("");
                  }}
                  placeholder="Enter your password"
                  className="h-14 w-full rounded-xl border border-[#d5dad3] bg-white px-4 pr-12 text-base text-[#183a2a] shadow-sm transition placeholder:text-[#a0aaa2] hover:border-[#aebaae] focus:border-[#183a2a] focus:outline-none focus:ring-4 focus:ring-[#183a2a]/8"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-[#78877d] transition hover:text-[#183a2a]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  <EyeIcon hidden={showPassword} />
                </button>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-[#e9c8c1] bg-[#fff3f0] px-4 py-3 text-sm text-[#9b4134]"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex h-14 w-full items-center justify-center rounded-xl bg-[#183a2a] px-5 text-sm font-bold text-white shadow-[0_10px_24px_rgba(24,58,42,0.2)] transition hover:-translate-y-0.5 hover:bg-[#244d39] hover:shadow-[0_14px_30px_rgba(24,58,42,0.25)] active:translate-y-0"
            >
              Sign in
            </button>
          </form>

          <div className="mt-8 rounded-xl border border-[#dfdfd8] bg-[#eeede7] px-4 py-3 text-sm text-[#69766e]">
            <span className="font-semibold text-[#344b3d]">Demo access:</span> user / password
          </div>
        </div>
      </section>
    </main>
  );
}
