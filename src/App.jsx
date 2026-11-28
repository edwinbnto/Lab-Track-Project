import { useEffect } from "react";
import { initLabTrack } from "./script.js";

export default function App() {
  useEffect(() => {
    initLabTrack();
  }, []);

  return (
    <>
      <section id="login">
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
            <div className="hint">
              <b>Demo accounts</b> (tap to fill)<br />
              <a href="#" data-fill="student@cvsu.edu.ph|student123">Student</a> ·{" "}
              <a href="#" data-fill="prof@cvsu.edu.ph|prof123">Professor</a> ·{" "}
              <a href="#" data-fill="admin@cvsu.edu.ph|admin123">Admin</a>
            </div>
          </div>
        </div>
      </section>

      <div id="app" className="app" hidden></div>
      <div id="modal" hidden></div>
    </>
  );
}