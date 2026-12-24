import { useEffect, useRef, useState } from "react";

import Reveal from "../ui/Reveal";
import { useToast } from "../../context/ToastContext";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const { showToast } = useToast();
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | done
  const [error, setError] = useState("");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!EMAIL_PATTERN.test(email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setStatus("loading");
    // Demo only: nothing is sent anywhere
    timer.current = setTimeout(() => {
      setStatus("done");
      setEmail("");
      showToast("You are on the list");
    }, 900);
  };

  return (
    <section className="section section--dark news" aria-labelledby="news-title">
      <div className="news__glow" aria-hidden="true" />
      <div className="container news__inner">
        <Reveal>
          <p className="eyebrow">The inner circle</p>
          <h2 id="news-title" className="display news__title">
            Get the drop first
          </h2>
          <p className="news__text">Early access to releases, private sales and studio news. No spam, ever.</p>
        </Reveal>

        <Reveal delay={150}>
          {status === "done" ? (
            <div className="news__done" role="status">
              <p>Welcome to VANTA. Your first drop alert is on its way.</p>
              <button type="button" className="link-arrow" onClick={() => setStatus("idle")}>
                Use another email
              </button>
            </div>
          ) : (
            <form className="news__form" onSubmit={handleSubmit} noValidate>
              <label htmlFor="news-email" className="sr-only">
                Email address
              </label>
              <input
                id="news-email"
                type="email"
                placeholder="Your email address"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-invalid={Boolean(error)}
                aria-describedby={error ? "news-error" : undefined}
                disabled={status === "loading"}
              />
              <button type="submit" className="btn" disabled={status === "loading"}>
                {status === "loading" ? "Joining..." : "Subscribe"}
              </button>
            </form>
          )}
          {error && (
            <p id="news-error" className="news__error" role="alert">
              {error}
            </p>
          )}
        </Reveal>
      </div>
    </section>
  );
}