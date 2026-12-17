import { importShared } from './__federation_fn_import-D-maCFIJ.js';
import { a as api, g as getErrorMessage, j as jsxRuntimeExports } from './api-BAyYlyVl.js';

const __vite_import_meta_env__ = {};
const {useEffect,useState} = await importShared('react');

const {Link,useNavigate,useParams} = await importShared('react-router-dom');
const qrImageUrl = __vite_import_meta_env__?.VITE_PAYMENT_QR_IMAGE;
function EnrollmentPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const [course, setCourse] = useState(null);
  const [enrollment, setEnrollment] = useState(null);
  const [transactionReference, setTransactionReference] = useState("");
  const [paymentReceipt, setPaymentReceipt] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  useEffect(() => {
    let active = true;
    api.get(`/courses/${encodeURIComponent(slug || "")}`).then((r) => {
      if (active) setCourse(r.data?.data ?? r.data);
    }).catch((e) => {
      if (active) setError(getErrorMessage(e));
    });
    return () => {
      active = false;
    };
  }, [slug]);
  async function handleCreateEnrollment(e) {
    e.preventDefault();
    if (!slug) return;
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/enrollments", { courseSlug: slug });
      setEnrollment(data?.data ?? data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  async function handleSubmitPayment(e) {
    e.preventDefault();
    if (!enrollment?.id) return;
    setBusy(true);
    setError("");
    try {
      const { data } = await api.post("/payments/submit", {
        enrollmentId: enrollment.id,
        transactionReference: transactionReference.trim()
      });
      setPaymentReceipt(data?.data ?? data);
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setBusy(false);
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "narrow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "back-link", to: `/courses/${slug || ""}`, children: "← Back to course" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "booking-layout", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "panel", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "COURSE ENROLLMENT" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: course?.title || "Loading course…" }),
        course?.shortDescription && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: course.shortDescription }),
        error && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error", children: error }),
        !enrollment ? /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleCreateEnrollment, children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: "Step 1: Create your enrollment booking reference." }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "button",
            {
              className: "button primary full",
              type: "submit",
              disabled: busy || !course,
              children: busy ? "Creating booking…" : "Create enrollment request"
            }
          )
        ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "success", children: [
            "Enrollment created. Reference:",
            " ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: enrollment.bookingReference }),
            " (Status:",
            " ",
            enrollment.status,
            ")"
          ] }),
          paymentReceipt ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "success", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { children: [
              "Payment submitted with reference",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: paymentReceipt.transactionReference }),
              "."
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                type: "button",
                className: "button primary",
                onClick: () => navigate("/dashboard"),
                children: "Go to dashboard"
              }
            )
          ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("form", { onSubmit: handleSubmitPayment, children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "muted", children: "Step 2: Complete payment and enter your transaction reference below." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("label", { children: [
              "Transaction / UTR reference",
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "input",
                {
                  type: "text",
                  required: true,
                  maxLength: 100,
                  value: transactionReference,
                  onChange: (e) => setTransactionReference(e.target.value),
                  placeholder: "e.g. TXN123456789"
                }
              )
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "button",
              {
                className: "button primary full",
                type: "submit",
                disabled: busy,
                children: busy ? "Submitting payment…" : "Submit payment reference"
              }
            )
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("aside", { className: "payment-card", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Payment" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Scan the official payment QR provided by your academy." }),
        qrImageUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            className: "payment-qr",
            src: qrImageUrl,
            alt: "Course payment QR code"
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "qr-placeholder", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "QR" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Set VITE_PAYMENT_QR_IMAGE in .env for your QR image" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: course?.price != null ? `Amount: ₹${Number(course.price).toLocaleString("en-IN")}` : "Course fee" })
      ] })
    ] })
  ] });
}

export { EnrollmentPage as default };
