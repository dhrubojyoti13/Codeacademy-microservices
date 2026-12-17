import { importShared } from './__federation_fn_import-D-maCFIJ.js';
import { a as api, u as unwrapList, g as getErrorMessage, j as jsxRuntimeExports } from './api-BAyYlyVl.js';

const {useEffect,useMemo,useState} = await importShared('react');

const {Link} = await importShared('react-router-dom');
function Home() {
  const [courses, setCourses] = useState([]);
  const [search, setSearch] = useState("");
  const [busy, setBusy] = useState(true);
  const [error, setError] = useState("");
  useEffect(() => {
    let active = true;
    api.get("/courses").then((res) => {
      if (active) setCourses(unwrapList(res.data));
    }).catch((err) => {
      if (active) setError(getErrorMessage(err));
    }).finally(() => {
      if (active) setBusy(false);
    });
    return () => {
      active = false;
    };
  }, []);
  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return courses;
    return courses.filter(
      (c) => c.title.toLowerCase().includes(q) || (c.language || "").toLowerCase().includes(q) || (c.level || "").toLowerCase().includes(q)
    );
  }, [courses, search]);
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("main", { children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "hero", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "LEARN • BUILD • GROW" }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { children: [
        "Build skills.",
        /* @__PURE__ */ jsxRuntimeExports.jsx("br", {}),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: "Build your future." })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: "Practical programming courses designed to help you become a confident developer." }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("a", { className: "button primary", href: "#courses", children: "Explore courses" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { id: "courses", className: "section", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "section-heading", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "eyebrow", children: "COURSE CATALOG" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { children: "Explore our courses" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "input",
          {
            type: "search",
            className: "search-input",
            placeholder: "Filter by title, language, or level...",
            value: search,
            onChange: (e) => setSearch(e.target.value)
          }
        )
      ] }),
      busy ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "notice", children: "Loading courses…" }) : error ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "error", children: error }) : filtered.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "notice", children: "No matching courses found." }) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "course-grid", children: filtered.map((c, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs("article", { className: "course-card", children: [
        c.thumbnailUrl ? /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            className: "course-image",
            src: c.thumbnailUrl,
            alt: c.title
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "course-image image-placeholder", children: "</>" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "course-content", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "course-meta", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.level || "Programming" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { children: c.durationWeeks ? `${c.durationWeeks} weeks` : "" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { children: c.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { children: c.shortDescription || c.description || "Learn practical skills through structured lessons and projects." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "course-bottom", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("strong", { children: c.price != null ? `₹${Number(c.price).toLocaleString("en-IN")}` : "See course" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { className: "button small", to: `/courses/${c.slug}`, children: "View course →" })
          ] })
        ] })
      ] }, c.id || c.slug || i)) })
    ] })
  ] });
}

export { Home as default };
