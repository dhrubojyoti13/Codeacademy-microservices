import { importShared } from './__federation_fn_import-D-maCFIJ.js';
import { j as jsxRuntimeExports, a as api, u as unwrapList, g as getErrorMessage } from './api-BAyYlyVl.js';

const {useEffect,useState} = await importShared('react');

const {Link} = await importShared('react-router-dom');
function getStoredUser() {
  try {
    const raw = localStorage.getItem("codeacademy_user");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}
function Dashboard() {
  const user = getStoredUser();
  const [enrollments, setEnrollments] = useState([]);
  const [payments, setPayments] = useState([]);
  const [selectedEnrollmentId, setSelectedEnrollmentId] = useState("");
  const [txnRef, setTxnRef] = useState("");
  const [paymentMsg, setPaymentMsg] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  async function loadData() {
    setError("");
    try {
      const [enrRes, payRes] = await Promise.all([
        api.get("/enrollments/my"),
        api.get("/student/payments/my").catch(() => ({ data: [] }))
      ]);
      const enrList = unwrapList(enrRes.data);
      const payList = unwrapList(payRes.data);
      setEnrollments(enrList);
      setPayments(payList);
      const payable = enrList.find(
        (e) => e.status === "PENDING_PAYMENT" || e.status === "PAYMENT_REJECTED"
      );
      if (payable && !selectedEnrollmentId) {
        setSelectedEnrollmentId(payable.id);
      }
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }
  useEffect(() => {
    loadData();
  }, []);
  async function handlePaymentSubmit(e) {
    e.preventDefault();
    if (!selectedEnrollmentId || !txnRef.trim()) return;
    setSubmitting(true);
    setPaymentMsg("");
    setError("");
    try {
      await api.post("/payments/submit", {
        enrollmentId: selectedEnrollmentId,
        transactionReference: txnRef.trim()
      });
      setTxnRef("");
      setPaymentMsg("Payment transaction reference submitted.");
      await loadData();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  }
  const payableEnrollments = enrollments.filter(
    (e) => e.status === "PENDING_PAYMENT" || e.status === "PAYMENT_REJECTED"
  );
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "section dashboard", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "dashboard-heading", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "STUDENT AREA" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { children: [
          "Welcome",
          user?.fullName || user?.name ? `, ${user.fullName || user.name}` : "",
          "!"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: "Your enrollments and payment verification status" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "button primary", to: "/", children: "Browse courses" })
    ] }),
    paymentMsg && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "success", children: paymentMsg }),
    error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error", children: error }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "My enrollments" }),
      enrollments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: "No enrollments found yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "enrollment-list", children: enrollments.map((en, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        "article",
        {
          className: "enrollment-item",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: en.courseTitle || en.course?.title || "Enrolled course" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
                "Reference: ",
                en.bookingReference || "—",
                " · Amount: ₹",
                Number(en.amount || 0).toLocaleString("en-IN")
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status", children: en.status || "Submitted" })
          ]
        },
        en.id || en.bookingReference || i
      )) })
    ] }),
    payableEnrollments.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel dashboard-spacer", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Submit payment reference" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handlePaymentSubmit, children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
          "Enrollment",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "select",
            {
              value: selectedEnrollmentId,
              onChange: (e) => setSelectedEnrollmentId(e.target.value),
              children: payableEnrollments.map((en) => /* @__PURE__ */ jsxRuntimeExports.jsxs("option", { value: en.id, children: [
                en.bookingReference,
                " — ",
                en.courseTitle || en.course?.title
              ] }, en.id))
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
          "Transaction reference",
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "input",
            {
              type: "text",
              required: true,
              maxLength: 100,
              value: txnRef,
              onChange: (e) => setTxnRef(e.target.value),
              placeholder: "Enter payment reference"
            }
          )
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "button",
          {
            className: "button primary",
            type: "submit",
            disabled: submitting,
            children: submitting ? "Submitting…" : "Submit payment"
          }
        )
      ] })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "panel dashboard-spacer", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "My payments" }),
      payments.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: "No payment submissions recorded yet." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "enrollment-list", children: payments.map((p) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "enrollment-item", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { children: [
            p.courseTitle,
            " · ",
            p.bookingReference
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
            "Txn Ref: ",
            p.transactionReference,
            " · Amount: ₹",
            Number(p.amount || 0).toLocaleString("en-IN")
          ] }),
          p.adminRemarks && /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "muted", children: [
            "Admin remarks: ",
            p.adminRemarks
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "status", children: p.paymentStatus })
      ] }, p.paymentId)) })
    ] })
  ] });
}

export { Dashboard as default };
