import { useEffect, useState } from "react";
import { initLabTrack } from "./script.js";

function Eye({ off }) {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12z" />
      <circle cx="12" cy="12" r="3" />
      {off && <line x1="3" y1="3" x2="21" y2="21" />}
    </svg>
  );
}

function PasswordInput({ id, value, onChange, placeholder, bad }) {
  const [show, setShow] = useState(false);
  return (
    <div className="su-pw">
      <input
        id={id}
        className={"su-in" + (bad ? " bad" : "")}
        type={show ? "text" : "password"}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        autoComplete="new-password"
      />
      <button
        type="button"
        className="su-eye"
        onClick={() => setShow(!show)}
        aria-label={show ? "Hide password" : "Show password"}
      >
        <Eye off={!show} />
      </button>
    </div>
  );
}

function Shell({ onSignIn, children }) {
  return (
    <div className="su">
      <div className="su-left">
        <header className="su-top">
          <div className="su-logo">
            Lab<span>Track</span>
          </div>
          <div className="su-pill">
            <button type="button" className="on">Sign up</button>
            <button type="button" onClick={() => onSignIn("")}>Sign in</button>
          </div>
        </header>
        <div className="su-body">{children}</div>
      </div>
      <div className="su-right">
        <img className="seal" alt="Cavite State University seal" src="/seal.png" />
        <h3>LabTrack</h3>
        <p>Laboratory equipment borrowing, inventory and issue reporting for CEIT</p>
      </div>
    </div>
  );
}

function SignUp({ onSignIn, onDone }) {
  const [f, setF] = useState({ username: "", email: "", pw: "", pw2: "" });
  const [agree, setAgree] = useState(false);
  const [err, setErr] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const longEnough = f.pw.length >= 8;

  function submit(e) {
    e.preventDefault();
    const lt = window.LabTrack;
    const un = f.username.trim();
    const em = f.email.trim().toLowerCase();
    const n = {};

    if (!un) n.username = "Please enter a username.";
    else if (lt && lt.usernameTaken(un)) n.username = "This username is already taken.";

    if (!em) n.email = "Please enter your CvSU email.";
    else if (!/^[^\s@]+@cvsu\.edu\.ph$/.test(em))
      n.email = "Please use your CvSU email (@cvsu.edu.ph).";
    else if (lt && lt.emailTaken(em))
      n.email = "An account is already registered with this CvSU email address.";

    if (!longEnough) n.pw = "Password must be at least 8 characters.";
    if (f.pw2 !== f.pw) n.pw2 = "The passwords do not match. Please try again.";
    if (!agree) n.agree = "Please agree to the terms and policy.";

    setErr(n);
    if (Object.keys(n).length || !lt) return;
    lt.register(un, em, f.pw);
    onDone(em);
  }

  return (
    <Shell onSignIn={onSignIn}>
      <form className="su-form" onSubmit={submit} noValidate>
        <h3 className="su-title">Sign up</h3>
        <div className="su-sub">Get Started Now</div>
        <p className="su-desc">Enter your credentials to create your account.</p>

        <div className="su-lab">
          <label htmlFor="su-user">Username</label>
          {err.username && <small className="su-err">{err.username}</small>}
        </div>
        <input
          id="su-user"
          className={"su-in" + (err.username ? " bad" : "")}
          type="text"
          placeholder="Enter your username"
          value={f.username}
          onChange={set("username")}
          autoComplete="username"
        />

        <div className="su-lab">
          <label htmlFor="su-email">Email</label>
          {err.email && <small className="su-err">{err.email}</small>}
        </div>
        <input
          id="su-email"
          className={"su-in" + (err.email ? " bad" : "")}
          type="email"
          placeholder="Enter your CvSU email"
          value={f.email}
          onChange={set("email")}
          autoComplete="email"
        />

        <div className="su-lab">
          <label htmlFor="su-pw">Password</label>
          {err.pw && <small className="su-err">{err.pw}</small>}
        </div>
        <PasswordInput
          id="su-pw"
          placeholder="••••••••"
          value={f.pw}
          onChange={set("pw")}
          bad={err.pw}
        />

        <div className="su-lab">
          <label htmlFor="su-pw2">Confirm password</label>
          {err.pw2 && <small className="su-err">{err.pw2}</small>}
        </div>
        <PasswordInput
          id="su-pw2"
          placeholder="••••••••"
          value={f.pw2}
          onChange={set("pw2")}
          bad={err.pw2}
        />

        <div className={"su-rule" + (longEnough ? " ok" : "")}>
          <span className="su-chk">{longEnough ? "✓" : ""}</span>
          Password must be at least 8 characters
        </div>

        <label className="su-terms">
          <input
            type="checkbox"
            checked={agree}
            onChange={(e) => setAgree(e.target.checked)}
          />
          <span>
            I agree to the{" "}
            <a href="#" onClick={(e) => e.preventDefault()}>terms and policy</a>
          </span>
        </label>
        {err.agree && <small className="su-err su-errl">{err.agree}</small>}

        <button type="submit" className="btn y">Sign up</button>

        <div className="su-alt">
          Have an account?{" "}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              onSignIn("");
            }}
          >
            Sign in
          </a>
        </div>
      </form>
    </Shell>
  );
}

function Success({ email, onSignIn }) {
  return (
    <Shell onSignIn={onSignIn}>
      <div className="su-done">
        <h3 className="su-title">Registration Successful</h3>
        <p>
          Your account has been successfully created. You can now sign in using
          your registered credentials to access your account.
        </p>
        <button type="button" className="btn y" onClick={() => onSignIn(email)}>
          Sign in
        </button>
      </div>
    </Shell>
  );
}

export default function App() {
  const [page, setPage] = useState("login"); // "login" | "signup" | "success"
  const [email, setEmail] = useState("");

  useEffect(() => {
    initLabTrack();
  }, []);

  function goLogin(prefill) {
    setPage("login");
    const em = document.getElementById("em");
    const pw = document.getElementById("pw");
    if (em) em.value = prefill || "";
    if (pw) pw.value = "";
    window.scrollTo(0, 0);
  }

  return (
    <>
      <section id="login" style={page === "login" ? undefined : { display: "none" }}>
        <div className="l">
          <img className="seal" alt="Cavite State University seal" src="/seal.png" />
          <h3 style={{ margin: 0, fontSize: 26 }}>LabTrack</h3>
          <p style={{ maxWidth: 260, opacity: 0.9 }}>
            Laboratory equipment borrowing, inventory and issue reporting for CEIT
          </p>
        </div>
        <div className="r">
          <div className="box">
            <h3>Sign in</h3>
            <label htmlFor="em">Email</label>
            <input id="em" type="email" placeholder="name@cvsu.edu.ph" autoComplete="username" />
            <label htmlFor="pw">Password</label>
            <input id="pw" type="password" placeholder="••••••••" autoComplete="current-password" />
            <div id="lerr" className="msg er" hidden>Invalid email or password.</div>
            <button className="btn" id="lgo" style={{ width: "100%", padding: 10 }}>
              Log in
            </button>
            <div className="hint" style={{ textAlign: "center" }}>
              <a
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  setPage("signup");
                  window.scrollTo(0, 0);
                }}
                style={{ color: "var(--g)", textDecoration: "none", fontWeight: 600 }}
              >
                Sign up
              </a>{" "}
              ·{" "}
              <a
                href="#"
                onClick={(e) => e.preventDefault()}
                style={{ color: "var(--g)", textDecoration: "none", fontWeight: 600 }}
              >
                Forgot password
              </a>
            </div>
          </div>
        </div>
      </section>

      {page === "signup" && (
        <SignUp
          onSignIn={goLogin}
          onDone={(em) => {
            setEmail(em);
            setPage("success");
            window.scrollTo(0, 0);
          }}
        />
      )}
      {page === "success" && <Success email={email} onSignIn={goLogin} />}

      <div id="app" className="app" hidden></div>
      <div id="modal" hidden></div>
    </>
  );
}