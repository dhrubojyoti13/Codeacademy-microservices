import { importShared } from './__federation_fn_import-D-maCFIJ.js';
import { j as jsxRuntimeExports, a as api, g as getErrorMessage } from './api-BLiUs2RE.js';

const {useState} = await importShared('react');

const {Link,useLocation,useNavigate} = await importShared('react-router-dom');
function saveAuthSession(data, fallbackEmail) {
  const token = data?.token || data?.accessToken;
  if (!token) {
    throw new Error("JWT token missing in login response.");
  }
  const user = {
    id: data?.userId || data?.id,
    name: data?.fullName || "",
    fullName: data?.fullName || "",
    email: data?.email || fallbackEmail,
    role: data?.role
  };
  localStorage.setItem("codeacademy_token", token);
  localStorage.setItem("codeacademy_user", JSON.stringify(user));
  window.dispatchEvent(new Event("codeacademy:auth-changed"));
}
function Login() {
  const navigate = useNavigate();
  const location = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const redirectTo = location.state?.from?.pathname || "/dashboard";
  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/auth/login", {
        email: email.trim(),
        password
      });
      saveAuthSession(data, email.trim());
      navigate(redirectTo, { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "auth-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "auth-card", onSubmit: handleSubmit, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "WELCOME BACK" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Log in to learn." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Sign in with your student account to manage enrollments." }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Email address",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "email",
          required: true,
          value: email,
          onChange: (e) => setEmail(e.target.value),
          placeholder: "you@example.com"
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Password",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "password",
          required: true,
          minLength: 8,
          value: password,
          onChange: (e) => setPassword(e.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "button primary full", type: "submit", disabled: busy, children: busy ? "Signing in…" : "Log in" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "auth-foot muted", children: [
      "New to CodeAcademy? ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/register", children: "Create an account" })
    ] })
  ] }) });
}

export { Login as default };
