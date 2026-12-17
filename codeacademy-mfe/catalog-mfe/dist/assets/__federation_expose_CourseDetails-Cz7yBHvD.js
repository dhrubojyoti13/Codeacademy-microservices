import { importShared } from './__federation_fn_import-D-maCFIJ.js';
import { a as api, g as getErrorMessage, j as jsxRuntimeExports } from './api-BAyYlyVl.js';

const {useEffect,useState} = await importShared('react');

const {Link,useParams} = await importShared('react-router-dom');
function CourseDetails() {
  const { slug } = useParams();
  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    setLoading(true);
    api.get(`/courses/${encodeURIComponent(slug || "")}`).then((r) => {
      if (active) setCourse(r.data?.data ?? r.data);
    }).catch((e) => {
      if (active) setError(getErrorMessage(e));
    }).finally(() => {
      if (active) setLoading(false);
    });
    return () => {
      active = false;
    };
  }, [slug]);
  if (error) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "narrow", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error", children: error }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/", children: "Back to courses" })
    ] });
  }
  if (loading || !course) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("main", { className: "narrow notice", children: "Loading course…" });
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { className: "narrow", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "back-link", to: "/", children: "← All courses" }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "detail-card", children: [
      course.thumbnailUrl && /* @__PURE__ */ jsxRuntimeExports.jsx(
        "img",
        {
          className: "detail-image",
          src: course.thumbnailUrl,
          alt: course.title
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: course.level || "PROGRAMMING COURSE" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { children: course.title }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "lead", children: course.shortDescription }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "detail-meta", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Duration:",
          " ",
          course.durationWeeks ? `${course.durationWeeks} weeks` : "Flexible"
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { children: [
          "Language: ",
          course.language || "English"
        ] })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "description", children: course.description || course.shortDescription }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "purchase-row", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("small", { children: "Course fee" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: course.price != null ? `₹${Number(course.price).toLocaleString("en-IN")}` : "Contact for price" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "button primary", to: `/enroll/${course.slug}`, children: "Enroll / Purchase" })
      ] })
    ] })
  ] });
}

export { CourseDetails as default };
