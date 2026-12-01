
import { useMemo } from "react";
import {
  BookOpenCheck,
  FilePenLine,
  Clock3,
  UsersRound,
  ArrowUpRight,
  Layers3,
} from "lucide-react";

import "../../../styles/instructor/course-statistics.css";

// ==========================================
// LOCALIZATION
// ==========================================

const COPY = {
  en: {
    eyebrow: "COURSE STUDIO / PERFORMANCE SNAPSHOT",
    title: "Your course portfolio",
    description:
      "A clear view of your courses, publishing progress, and student reach.",
    published: "Published courses",
    publishedNote: "Live in the marketplace",
    drafts: "Draft courses",
    draftsNote: "Work in progress",
    pending: "Pending review",
    pendingNote: "Awaiting approval",
    enrollments: "Total enrollments",
    enrollmentsNote: "Across published courses",
    total: "Total courses",
    breakdown: "Course publishing breakdown",
    loading: "Loading course statistics",
    empty: "No courses yet",
    emptyDescription:
      "Your course statistics will appear here when you start creating courses.",
  },
  ar: {
    eyebrow: "استوديو الدورات / نظرة على الأداء",
    title: "محفظة دوراتك التعليمية",
    description:
      "نظرة واضحة على دوراتك ومراحل نشرها ومدى وصولها إلى الطلاب.",
    published: "الدورات المنشورة",
    publishedNote: "متاحة في سوق الدورات",
    drafts: "الدورات المسودة",
    draftsNote: "قيد الإعداد",
    pending: "بانتظار المراجعة",
    pendingNote: "بانتظار الموافقة",
    enrollments: "إجمالي التسجيلات",
    enrollmentsNote: "في الدورات المنشورة",
    total: "إجمالي الدورات",
    breakdown: "توزيع حالات نشر الدورات",
    loading: "جارٍ تحميل إحصائيات الدورات",
    empty: "لا توجد دورات بعد",
    emptyDescription:
      "ستظهر إحصائيات دوراتك هنا بمجرد البدء في إنشاء الدورات.",
  },
};

// ==========================================
// DEMO DATA
// Replace with API data in backend phase.
// ==========================================

const DEMO_STATISTICS = {
  published: 5,
  drafts: 2,
  pending: 1,
  enrollments: 2480,
};

// ==========================================
// UTILITIES
// ==========================================

function safeNumber(value) {
  return Number.isFinite(value)
    ? Math.max(0, Math.floor(value))
    : 0;
}

function formatNumber(value, locale) {
  return new Intl.NumberFormat(
    locale === "ar" ? "ar-SA" : "en-US"
  ).format(value);
}

// ==========================================
// COURSE STATISTICS
// ==========================================

function CourseStatistics({
  language = "en",
  statistics = DEMO_STATISTICS,
  loading = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const data = useMemo(() => {
    return {
      published: safeNumber(statistics?.published),
      drafts: safeNumber(statistics?.drafts),
      pending: safeNumber(statistics?.pending),
      enrollments: safeNumber(statistics?.enrollments),
    };
  }, [statistics]);

  const totalCourses =
    data.published + data.drafts + data.pending;

  const isEmpty =
    !loading &&
    totalCourses === 0 &&
    data.enrollments === 0;

  const cards = [
    {
      id: "published",
      label: t.published,
      note: t.publishedNote,
      value: data.published,
      icon: BookOpenCheck,
      progress:
        totalCourses > 0
          ? (data.published / totalCourses) * 100
          : 0,
    },
    {
      id: "drafts",
      label: t.drafts,
      note: t.draftsNote,
      value: data.drafts,
      icon: FilePenLine,
      progress:
        totalCourses > 0
          ? (data.drafts / totalCourses) * 100
          : 0,
    },
    {
      id: "pending",
      label: t.pending,
      note: t.pendingNote,
      value: data.pending,
      icon: Clock3,
      progress:
        totalCourses > 0
          ? (data.pending / totalCourses) * 100
          : 0,
    },
    {
      id: "enrollments",
      label: t.enrollments,
      note: t.enrollmentsNote,
      value: data.enrollments,
      icon: UsersRound,
      progress: null,
    },
  ];

  return (
    <section
      className="course-statistics"
      aria-labelledby="course-statistics-title"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      aria-busy={loading}
    >
      <div className="course-statistics-heading">
        <div>
          <div className="course-statistics-eyebrow">
            <Layers3 size={15} aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 id="course-statistics-title">
            {t.title}
          </h2>

          <p>{t.description}</p>
        </div>

        <div className="course-statistics-total">
          <span>{t.total}</span>
          <strong>
            {loading
              ? "—"
              : formatNumber(totalCourses, locale)}
          </strong>
        </div>
      </div>

      {loading ? (
        <div
          className="course-statistics-grid"
          role="status"
          aria-label={t.loading}
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              className="course-statistics-card course-statistics-skeleton"
              key={index}
              aria-hidden="true"
            >
              <div className="cs-skeleton-icon" />
              <div className="cs-skeleton-number" />
              <div className="cs-skeleton-line" />
              <div className="cs-skeleton-line short" />
            </div>
          ))}
        </div>
      ) : isEmpty ? (
        <div className="course-statistics-empty">
          <Layers3 size={28} aria-hidden="true" />
          <h3>{t.empty}</h3>
          <p>{t.emptyDescription}</p>
        </div>
      ) : (
        <div className="course-statistics-grid">
          {cards.map((card) => {
            const Icon = card.icon;

            return (
              <article
                className={`course-statistics-card course-statistics-card--${card.id}`}
                key={card.id}
              >
                <div className="cs-card-top">
                  <span className="cs-card-icon">
                    <Icon
                      size={20}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />
                  </span>

                  <ArrowUpRight
                    className="cs-card-arrow"
                    size={17}
                    aria-hidden="true"
                  />
                </div>

                <div className="cs-card-content">
                  <strong className="cs-card-value">
                    {formatNumber(card.value, locale)}
                  </strong>

                  <h3 className="cs-card-label">
                    {card.label}
                  </h3>

                  <p className="cs-card-note">
                    {card.note}
                  </p>
                </div>

                {card.progress !== null ? (
                  <div
                    className="cs-progress"
                    role="progressbar"
                    aria-label={`${card.label}: ${Math.round(card.progress)}%`}
                    aria-valuenow={Math.round(card.progress)}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <span
                      className="cs-progress-fill"
                      style={{
                        width: `${card.progress}%`,
                      }}
                    />
                  </div>
                ) : (
                  <div
                    className="cs-card-bottom-accent"
                    aria-hidden="true"
                  />
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

export default CourseStatistics;
