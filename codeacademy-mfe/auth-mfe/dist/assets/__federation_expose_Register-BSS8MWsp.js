import { importShared } from './__federation_fn_import-D-maCFIJ.js';
import { j as jsxRuntimeExports, a as api, g as getErrorMessage } from './api-BLiUs2RE.js';

const {useState} = await importShared('react');

const {Link,useNavigate} = await importShared('react-router-dom');
function saveAuthSession(data, fallbackEmail) {
  const token = data?.token || data?.accessToken;
  if (!token) return;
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
function Register() {
  const navigate = useNavigate();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [mobileNumber, setMobileNumber] = useState("");
  const [password, setPassword] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");
  const [address, setAddress] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  async function handleSubmit(e) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const payload = {
        fullName: fullName.trim(),
        email: email.trim(),
        mobileNumber: mobileNumber.trim(),
        password,
        dateOfBirth,
        address: address.trim()
      };
      const { data } = await api.post("/auth/register", payload);
      saveAuthSession(data, payload.email);
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "auth-wrap", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { className: "auth-card", onSubmit: handleSubmit, children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "START YOUR JOURNEY" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: "Create your account." }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Register as a student to enroll in courses and track payments." }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Full name",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          required: true,
          minLength: 3,
          maxLength: 100,
          value: fullName,
          onChange: (e) => setFullName(e.target.value)
        }
      )
    ] }),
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
      "Mobile number",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "tel",
          required: true,
          value: mobileNumber,
          onChange: (e) => setMobileNumber(e.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Date of birth",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "date",
          required: true,
          value: dateOfBirth,
          onChange: (e) => setDateOfBirth(e.target.value)
        }
      )
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
      "Address",
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "input",
        {
          type: "text",
          required: true,
          value: address,
          onChange: (e) => setAddress(e.target.value)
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
    /* @__PURE__ */ jsxRuntimeExports.jsx("button", { className: "button primary full", type: "submit", disabled: busy, children: busy ? "Creating account…" : "Create account" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "auth-foot muted", children: [
      "Already registered? ",
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/login", children: "Log in" })
    ] })
  ] }) });
}

export { Register as default };
