import { useState } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Lock,
  User,
  Eye,
  EyeOff,
  AlertCircle,
  ArrowLeft,
  Info,
} from "lucide-react";
import { login, isAuthed, DEMO_CREDENTIALS } from "../auth";

const FIELD =
  "w-full bg-ink border rounded-xl pl-10 pr-3 py-2.5 text-sm text-cream placeholder-faint focus:outline-none transition-colors";

export default function AdminLogin() {
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from ?? "/admin";

  const [form, setForm] = useState({ username: "", password: "" });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  // Pehle se logged in ho to seedha dashboard.
  if (isAuthed()) return <Navigate to={from} replace />;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setErrors((prev) => {
      if (!prev[name] && !prev.form) return prev;
      const next = { ...prev };
      delete next[name];
      delete next.form;
      return next;
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const nextErrors = {};
    if (!form.username.trim()) nextErrors.username = "Username is required.";
    if (!form.password) nextErrors.password = "Password is required.";
    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      document.getElementById(Object.keys(nextErrors)[0])?.focus();
      return;
    }

    setSubmitting(true);
    const result = login(form.username, form.password);

    if (!result.ok) {
      setErrors({ form: result.error });
      setSubmitting(false);
      return;
    }

    navigate(from, { replace: true });
  };

  const border = (field) =>
    errors[field]
      ? "border-red-400/70 focus:border-red-400"
      : "border-line focus:border-accent";

  return (
    <div className="min-h-screen bg-ink text-cream flex flex-col items-center justify-center px-5 py-12">
      <div className="w-full max-w-sm">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-muted hover:text-accent transition-colors mb-8"
        >
          <ArrowLeft size={15} />
          Back to site
        </Link>

        <div className="bg-surface border border-line rounded-2xl p-7 shadow-lift">
          <div className="flex items-center gap-2.5 mb-6">
            <span className="w-9 h-9 rounded-lg bg-accent text-ink flex items-center justify-center shrink-0">
              <LayoutDashboard size={18} />
            </span>
            <span className="font-display text-lg tracking-tight">
              Event<span className="text-accent">ly</span>
            </span>
            <span className="px-1.5 py-0.5 rounded text-[0.6rem] uppercase tracking-wider bg-raised text-muted">
              Admin
            </span>
          </div>

          <h1 className="text-2xl font-display mb-2">Sign in</h1>
          <p className="text-sm text-muted mb-7">
            Enter your credentials to open the dashboard.
          </p>

          <form onSubmit={handleSubmit} noValidate className="space-y-5">
            <div>
              <label
                htmlFor="username"
                className="block text-xs uppercase tracking-[0.12em] text-muted mb-2"
              >
                Username
              </label>
              <div className="relative">
                <User
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                />
                <input
                  id="username"
                  name="username"
                  type="text"
                  autoComplete="username"
                  value={form.username}
                  onChange={handleChange}
                  placeholder="admin"
                  aria-invalid={Boolean(errors.username)}
                  aria-describedby={
                    errors.username ? "username-error" : undefined
                  }
                  className={`${FIELD} ${border("username")}`}
                />
              </div>
              {errors.username && (
                <p
                  id="username-error"
                  className="flex items-center gap-1.5 text-xs text-red-400 mt-1.5"
                >
                  <AlertCircle size={13} className="shrink-0" />
                  {errors.username}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="block text-xs uppercase tracking-[0.12em] text-muted mb-2"
              >
                Password
              </label>
              <div className="relative">
                <Lock
                  size={16}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
                />
                <input
                  id="password"
                  name="password"
                  type={showPassword ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  aria-invalid={Boolean(errors.password)}
                  aria-describedby={
                    errors.password ? "password-error" : undefined
                  }
                  className={`${FIELD} ${border("password")} pr-10`}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((v) => !v)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                  className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-muted hover:text-cream transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
              {errors.password && (
                <p
                  id="password-error"
                  className="flex items-center gap-1.5 text-xs text-red-400 mt-1.5"
                >
                  <AlertCircle size={13} className="shrink-0" />
                  {errors.password}
                </p>
              )}
            </div>

            {/* Ghalat credentials ka message — form-level */}
            <p role="alert" aria-live="assertive" className="min-h-4">
              {errors.form && (
                <span className="flex items-center gap-1.5 text-xs text-red-400">
                  <AlertCircle size={13} className="shrink-0" />
                  {errors.form}
                </span>
              )}
            </p>

            <button
              type="submit"
              disabled={submitting}
              className="w-full px-5 py-3 rounded-full bg-accent text-ink text-sm font-semibold transition hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? "Signing in…" : "Sign in"}
            </button>
          </form>
        </div>

        {/* Demo credentials — inke bagair koi andar ja hi nahi sakta */}
        {/* <div className="flex items-start gap-2.5 mt-5 p-4 rounded-xl border border-line bg-surface/60">
          <Info size={15} className="text-accent shrink-0 mt-0.5" />
          <div className="text-xs text-muted leading-relaxed">
            <p className="text-cream font-medium mb-1">Demo login</p>
            <p className="mb-2">
              Username{" "}
              <code className="text-accent">{DEMO_CREDENTIALS.username}</code> ·
              password{" "}
              <code className="text-accent">{DEMO_CREDENTIALS.password}</code>
            </p>
            <p>
              This is a front-end mock, not real authentication — the check runs
              in the browser and the credentials sit in the bundle. A real admin
              area needs a server to verify the session on every request.
            </p>
          </div>
        </div> */}
      </div>
    </div>
  );
}
