
import {
  Search,
  SlidersHorizontal,
  RotateCcw,
  ChevronDown,
  X,
} from "lucide-react";

import "../../../styles/instructor/course-search-filters.css";

// ==========================================
// P15.02.04 — LOCALIZATION
// ==========================================

const COPY = {
  en: {
    eyebrow: "COURSE STUDIO / DISCOVERY CONTROLS",
    title: "Find your courses.",
    description:
      "Search, filter, and organize your teaching portfolio.",
    searchPlaceholder: "Search by course title...",
    searchLabel: "Search courses",
    all: "All courses",
    published: "Published",
    drafts: "Drafts",
    pending: "Pending",
    archived: "Archived",
    category: "Category",
    allCategories: "All categories",
    sort: "Sort by",
    defaultSort: "Default order",
    titleAsc: "Title A–Z",
    titleDesc: "Title Z–A",
    mostEnrolled: "Most enrolled",
    leastEnrolled: "Least enrolled",
    results: "Showing",
    of: "of",
    courses: "courses",
    reset: "Reset filters",
    clearSearch: "Clear search",
  },
  ar: {
    eyebrow: "استوديو الدورات / أدوات البحث",
    title: "اعثر على دوراتك.",
    description:
      "ابحث وصفِّ ورتّب دوراتك التعليمية بسهولة.",
    searchPlaceholder: "ابحث باسم الدورة...",
    searchLabel: "البحث عن الدورات",
    all: "جميع الدورات",
    published: "منشورة",
    drafts: "مسودات",
    pending: "بانتظار المراجعة",
    archived: "مؤرشفة",
    category: "التصنيف",
    allCategories: "جميع التصنيفات",
    sort: "ترتيب حسب",
    defaultSort: "الترتيب الافتراضي",
    titleAsc: "العنوان أ–ي",
    titleDesc: "العنوان ي–أ",
    mostEnrolled: "الأكثر تسجيلًا",
    leastEnrolled: "الأقل تسجيلًا",
    results: "عرض",
    of: "من",
    courses: "دورات",
    reset: "إعادة ضبط الفلاتر",
    clearSearch: "مسح البحث",
  },
};

function formatNumber(value, locale) {
  return new Intl.NumberFormat(
    locale === "ar" ? "ar-SA" : "en-US"
  ).format(value);
}

// ==========================================
// COMPONENT
// ==========================================

function CourseSearchFilters({
  language = "en",
  search = "",
  onSearchChange,
  status = "all",
  onStatusChange,
  category = "all",
  onCategoryChange,
  sort = "default",
  onSortChange,
  categories = [],
  counts = {},
  resultCount = 0,
  totalCount = 0,
  onReset,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const tabs = [
    { id: "all", label: t.all, count: counts.all ?? 0 },
    {
      id: "published",
      label: t.published,
      count: counts.published ?? 0,
    },
    {
      id: "draft",
      label: t.drafts,
      count: counts.draft ?? 0,
    },
    {
      id: "pending",
      label: t.pending,
      count: counts.pending ?? 0,
    },
    {
      id: "archived",
      label: t.archived,
      count: counts.archived ?? 0,
    },
  ];

  const hasActiveFilters =
    search.trim() !== "" ||
    status !== "all" ||
    category !== "all" ||
    sort !== "default";

  return (
    <section
      className="course-search-filters"
      aria-labelledby="csf-title"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="csf-heading">
        <div>
          <span className="csf-eyebrow">
            <SlidersHorizontal size={14} aria-hidden="true" />
            {t.eyebrow}
          </span>

          <h2 id="csf-title">{t.title}</h2>
          <p>{t.description}</p>
        </div>

        <span className="csf-result-badge">
          {formatNumber(resultCount, locale)}
          <span>/</span>
          {formatNumber(totalCount, locale)}
        </span>
      </div>

      {/* ==================================
          SEARCH INPUT
      ================================== */}

      <div className="csf-search">
        <Search
          size={19}
          className="csf-search-icon"
          aria-hidden="true"
        />

        <input
          type="search"
          value={search}
          onChange={(event) =>
            onSearchChange?.(event.target.value)
          }
          placeholder={t.searchPlaceholder}
          aria-label={t.searchLabel}
        />

        {search.length > 0 && (
          <button
            type="button"
            className="csf-clear"
            onClick={() => onSearchChange?.("")}
            aria-label={t.clearSearch}
          >
            <X size={16} aria-hidden="true" />
          </button>
        )}
      </div>

      {/* ==================================
          PUBLISHING STATUS TABS
      ================================== */}

      <div
        className="csf-tabs"
        role="group"
        aria-label={t.all}
      >
        {tabs.map((tab) => (
          <button
            type="button"
            key={tab.id}
            className={`csf-tab ${
              status === tab.id ? "is-active" : ""
            }`}
            onClick={() => onStatusChange?.(tab.id)}
            aria-pressed={status === tab.id}
          >
            <span>{tab.label}</span>
            <span className="csf-tab-count">
              {formatNumber(tab.count, locale)}
            </span>
          </button>
        ))}
      </div>

      {/* ==================================
          CATEGORY & SORT
      ================================== */}

      <div className="csf-controls">
        <div className="csf-select-field">
          <label htmlFor="csf-category">
            {t.category}
          </label>

          <div className="csf-select-wrap">
            <select
              id="csf-category"
              value={category}
              onChange={(event) =>
                onCategoryChange?.(event.target.value)
              }
            >
              <option value="all">
                {t.allCategories}
              </option>

              {categories.map((item) => (
                <option
                  key={item.value}
                  value={item.value}
                >
                  {item.label}
                </option>
              ))}
            </select>

            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>

        <div className="csf-select-field">
          <label htmlFor="csf-sort">
            {t.sort}
          </label>

          <div className="csf-select-wrap">
            <select
              id="csf-sort"
              value={sort}
              onChange={(event) =>
                onSortChange?.(event.target.value)
              }
            >
              <option value="default">
                {t.defaultSort}
              </option>
              <option value="title-asc">
                {t.titleAsc}
              </option>
              <option value="title-desc">
                {t.titleDesc}
              </option>
              <option value="most-enrolled">
                {t.mostEnrolled}
              </option>
              <option value="least-enrolled">
                {t.leastEnrolled}
              </option>
            </select>

            <ChevronDown size={16} aria-hidden="true" />
          </div>
        </div>
      </div>

      {/* ==================================
          RESULT COUNT & RESET
      ================================== */}

      <div className="csf-footer">
        <p aria-live="polite" aria-atomic="true">
          {t.results}{" "}
          <strong>
            {formatNumber(resultCount, locale)}
          </strong>{" "}
          {t.of}{" "}
          {formatNumber(totalCount, locale)}{" "}
          {t.courses}
        </p>

        {hasActiveFilters && (
          <button
            type="button"
            className="csf-reset"
            onClick={onReset}
          >
            <RotateCcw size={14} aria-hidden="true" />
            {t.reset}
          </button>
        )}
      </div>
    </section>
  );
}

export default CourseSearchFilters;
