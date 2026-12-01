
import { useId, useMemo, useState } from "react";
import {
  Activity,
  ArrowDown,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  Lightbulb,
  Search,
  Users,
} from "lucide-react";

import "../../../styles/instructor/course-performance.css";

// ==========================================
// TRANSLATIONS
// ==========================================

const COPY = {
  en: {
    eyebrow: "COURSE INTELLIGENCE / 04",
    title: "Behind every course.",
    description:
      "Understand performance beyond enrollments.",
    enrollments: "Total enrollments",
    completion: "Avg. completion",
    engagement: "Avg. engagement",
    leaderboard: "Course leaderboard",
    leaderboardDescription:
      "A closer look at how your courses perform.",
    search: "Search courses...",
    sort: "Sort courses",
    sortOptions: {
      enrollments: "Most enrolled",
      completion: "Highest completion",
      engagement: "Highest engagement",
      rating: "Highest rated",
    },
    students: "Students",
    rating: "Rating",
    status: "Status",
    excellent: "Excellent",
    good: "On track",
    attention: "Needs attention",
    noResults: "No matching courses found.",
    insightEyebrow: "INSTRUCTOR INSIGHT",
    insightTitle: "One course needs your attention.",
    insightBody: (title, rate) =>
      `${title} has a ${rate}% completion rate. Review lesson drop-off and consider improving difficult modules.`,
    healthyTitle: "Your courses are progressing well.",
    healthyBody:
      "All listed courses have completion rates of at least 60%. Continue monitoring engagement and student feedback.",
    noCoursesTitle: "No course performance yet.",
    noCoursesBody:
      "Publish your first course to start building performance insights.",
    coursesCount: "Courses",
  },

  ar: {
    eyebrow: "تحليلات الدورات / ٠٤",
    title: "ما وراء كل دورة.",
    description:
      "افهم أداء دوراتك بما يتجاوز أعداد التسجيل.",
    enrollments: "إجمالي التسجيلات",
    completion: "متوسط الإكمال",
    engagement: "متوسط التفاعل",
    leaderboard: "ترتيب أداء الدورات",
    leaderboardDescription:
      "نظرة تفصيلية على أداء دوراتك التعليمية.",
    search: "ابحث عن دورة...",
    sort: "ترتيب الدورات",
    sortOptions: {
      enrollments: "الأكثر تسجيلًا",
      completion: "الأعلى إكمالًا",
      engagement: "الأعلى تفاعلًا",
      rating: "الأعلى تقييمًا",
    },
    students: "الطلاب",
    rating: "التقييم",
    status: "الحالة",
    excellent: "ممتاز",
    good: "أداء جيد",
    attention: "يحتاج متابعة",
    noResults: "لم يتم العثور على دورات مطابقة.",
    insightEyebrow: "رؤية للمدرب",
    insightTitle: "إحدى دوراتك تحتاج إلى اهتمامك.",
    insightBody: (title, rate) =>
      `معدل إكمال دورة ${title} هو ${rate}٪. راجع الدروس التي يتوقف عندها الطلاب وفكّر في تحسين الوحدات الصعبة.`,
    healthyTitle: "دوراتك تحقق تقدمًا جيدًا.",
    healthyBody:
      "جميع الدورات المعروضة تحقق معدل إكمال لا يقل عن ٦٠٪. واصل متابعة التفاعل وآراء الطلاب.",
    noCoursesTitle: "لا تتوفر بيانات أداء بعد.",
    noCoursesBody:
      "انشر دورتك الأولى لبدء متابعة مؤشرات الأداء.",
    coursesCount: "الدورات",
  },
};

// ==========================================
// DEMO DATA
//
// Replace with instructor-specific API data.
//
// Completion and engagement are percentages.
// All values are illustrative.
// ==========================================

const DEMO_COURSES = [
  {
    id: "course-react",
    title: {
      en: "Modern React Development",
      ar: "تطوير تطبيقات React الحديثة",
    },
    enrollments: 1120,
    completion: 84,
    engagement: 91,
    rating: 4.9,
  },
  {
    id: "course-design",
    title: {
      en: "Digital Product Design",
      ar: "تصميم المنتجات الرقمية",
    },
    enrollments: 840,
    completion: 72,
    engagement: 80,
    rating: 4.8,
  },
  {
    id: "course-node",
    title: {
      en: "Node.js Architecture",
      ar: "هندسة تطبيقات Node.js",
    },
    enrollments: 520,
    completion: 48,
    engagement: 62,
    rating: 4.6,
  },
];

// ==========================================
// HELPERS
// ==========================================

function formatNumber(value, language, options = {}) {
  return new Intl.NumberFormat(
    language === "ar" ? "ar-SA" : "en-US",
    options
  ).format(value);
}

function clampPercent(value) {
  const number = Number(value);

  if (!Number.isFinite(number)) return 0;

  return Math.max(0, Math.min(100, number));
}

function getStatus(completion) {
  if (completion < 60) return "attention";
  if (completion >= 80) return "excellent";
  return "good";
}

function getCourseTitle(course, language) {
  if (typeof course.title === "string") {
    return course.title;
  }

  return (
    course.title?.[language] ||
    course.title?.en ||
    "Untitled course"
  );
}

function getAverage(courses, field) {
  if (!courses.length) return 0;

  const total = courses.reduce(
    (sum, course) => sum + (Number(course[field]) || 0),
    0
  );

  return total / courses.length;
}

// ==========================================
// SUMMARY CARD
// ==========================================

function PerformanceSummaryCard({
  label,
  value,
  Icon,
}) {
  return (
    <article className="instructor-performance-summary">
      <div className="instructor-performance-summary__icon">
        <Icon
          size={19}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </div>

      <strong className="instructor-performance-summary__value">
        {value}
      </strong>

      <span className="instructor-performance-summary__label">
        {label}
      </span>
    </article>
  );
}

// ==========================================
// COURSE ROW
// ==========================================

function CourseRow({
  course,
  index,
  language,
  t,
}) {
  const title = getCourseTitle(course, language);
  const completion = clampPercent(course.completion);
  const engagement = clampPercent(course.engagement);

  const status = getStatus(completion);

  const statusLabel =
    status === "excellent"
      ? t.excellent
      : status === "attention"
        ? t.attention
        : t.good;

  return (
    <article className="instructor-performance-course">
      <div className="instructor-performance-course__main">
        <span className="instructor-performance-course__rank">
          {String(index + 1).padStart(2, "0")}
        </span>

        <div className="instructor-performance-course__identity">
          <div className="instructor-performance-course__title-row">
            <h4>{title}</h4>

            <span
              className={`instructor-performance-course__status is-${status}`}
            >
              {statusLabel}
            </span>
          </div>

          <div className="instructor-performance-course__metadata">
            <span>
              <Users size={13} aria-hidden="true" />
              {formatNumber(course.enrollments, language)}
              {" "}
              {t.students}
            </span>

            <span>
              <Activity size={13} aria-hidden="true" />
              {formatNumber(engagement, language)}%
            </span>

            <span>
              ★ {formatNumber(course.rating, language, {
                minimumFractionDigits: 1,
                maximumFractionDigits: 1,
              })}
            </span>
          </div>
        </div>
      </div>

      <div className="instructor-performance-course__completion">
        <div className="instructor-performance-course__completion-heading">
          <span>{t.completion}</span>

          <strong>
            {formatNumber(completion, language)}%
          </strong>
        </div>

        <div
          className="instructor-performance-course__progress"
          role="progressbar"
          aria-label={`${title}: ${t.completion}`}
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={completion}
        >
          <span
            className={status === "attention" ? "is-low" : ""}
            style={{ width: `${completion}%` }}
          />
        </div>
      </div>
    </article>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function CoursePerformance({
  language = "en",
  courses = DEMO_COURSES,
  loading = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const searchId = useId();
  const sortId = useId();

  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("enrollments");

  const safeCourses = Array.isArray(courses) ? courses : [];

  // ==========================================
  // SUMMARY METRICS
  // ==========================================

  const summary = useMemo(() => {
    const totalEnrollments = safeCourses.reduce(
      (sum, course) =>
        sum + (Number(course.enrollments) || 0),
      0
    );

    return {
      enrollments: totalEnrollments,
      completion: getAverage(safeCourses, "completion"),
      engagement: getAverage(safeCourses, "engagement"),
    };
  }, [safeCourses]);

  // ==========================================
  // SEARCH AND SORT
  // ==========================================

  const visibleCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return safeCourses
      .filter((course) => {
        if (!query) return true;

        const titles =
          typeof course.title === "string"
            ? [course.title]
            : Object.values(course.title || {});

        return titles.some((title) =>
          String(title).toLowerCase().includes(query)
        );
      })
      .sort(
        (a, b) =>
          (Number(b[sortBy]) || 0) -
          (Number(a[sortBy]) || 0)
      );
  }, [safeCourses, search, sortBy]);

  // ==========================================
  // INSIGHT GENERATION
  // ==========================================

  const attentionCourse = useMemo(() => {
    return [...safeCourses]
      .filter(
        (course) =>
          Number(course.completion) < 60
      )
      .sort(
        (a, b) =>
          Number(a.completion) -
          Number(b.completion)
      )[0];
  }, [safeCourses]);

  const hasCourses = safeCourses.length > 0;

  const insightTitle = !hasCourses
    ? t.noCoursesTitle
    : attentionCourse
      ? t.insightTitle
      : t.healthyTitle;

  const insightBody = !hasCourses
    ? t.noCoursesBody
    : attentionCourse
      ? t.insightBody(
          getCourseTitle(attentionCourse, locale),
          formatNumber(
            attentionCourse.completion,
            locale
          )
        )
      : t.healthyBody;

  if (loading) {
    return (
      <section
        className="instructor-course-performance"
        aria-busy="true"
        aria-label={t.title}
      >
        <div className="instructor-course-performance__skeleton" />
        <div className="instructor-course-performance__skeleton instructor-course-performance__skeleton--large" />
      </section>
    );
  }

  return (
    <section
      className="instructor-course-performance"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      aria-labelledby="instructor-course-performance-title"
    >
      {/* ==================================
          SECTION HEADER
      ================================== */}

      <div className="instructor-course-performance__heading">
        <div className="instructor-course-performance__heading-copy">
          <span className="instructor-course-performance__eyebrow">
            {t.eyebrow}
          </span>

          <h2
            id="instructor-course-performance-title"
            className="instructor-course-performance__title"
          >
            {t.title}
          </h2>

          <p className="instructor-course-performance__description">
            {t.description}
          </p>
        </div>

        <span className="instructor-course-performance__count">
          <BookOpen size={15} aria-hidden="true" />

          {formatNumber(safeCourses.length, locale)}
          {" "}
          {t.coursesCount}
        </span>
      </div>

      {/* ==================================
          SUMMARY METRICS
      ================================== */}

      <div className="instructor-course-performance__summary-grid">
        <PerformanceSummaryCard
          Icon={Users}
          label={t.enrollments}
          value={formatNumber(summary.enrollments, locale)}
        />

        <PerformanceSummaryCard
          Icon={CheckCircle2}
          label={t.completion}
          value={`${formatNumber(
            summary.completion,
            locale,
            { maximumFractionDigits: 1 }
          )}%`}
        />

        <PerformanceSummaryCard
          Icon={Activity}
          label={t.engagement}
          value={`${formatNumber(
            summary.engagement,
            locale,
            { maximumFractionDigits: 1 }
          )}%`}
        />
      </div>

      {/* ==================================
          COURSE LEADERBOARD
      ================================== */}

      <div className="instructor-course-performance__leaderboard">
        <div className="instructor-course-performance__leaderboard-heading">
          <div>
            <h3>{t.leaderboard}</h3>
            <p>{t.leaderboardDescription}</p>
          </div>

          <div className="instructor-course-performance__controls">
            <div className="instructor-course-performance__search">
              <Search
                size={15}
                aria-hidden="true"
              />

              <input
                id={searchId}
                type="search"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder={t.search}
                aria-label={t.search}
              />
            </div>

            <div className="instructor-course-performance__sort">
              <select
                id={sortId}
                value={sortBy}
                onChange={(event) =>
                  setSortBy(event.target.value)
                }
                aria-label={t.sort}
              >
                {Object.entries(t.sortOptions).map(
                  ([key, label]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  )
                )}
              </select>

              <ChevronDown
                size={15}
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        <div className="instructor-course-performance__list">
          {visibleCourses.length > 0 ? (
            visibleCourses.map((course, index) => (
              <CourseRow
                key={course.id}
                course={course}
                index={index}
                language={locale}
                t={t}
              />
            ))
          ) : (
            <div className="instructor-course-performance__empty">
              <Search size={24} strokeWidth={1.5} />
              <p>{t.noResults}</p>
            </div>
          )}
        </div>
      </div>

      {/* ==================================
          INSTRUCTOR INSIGHT
      ================================== */}

      <aside className="instructor-course-performance__insight">
        <div className="instructor-course-performance__insight-icon">
          <Lightbulb
            size={19}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>

        <div className="instructor-course-performance__insight-content">
          <span>{t.insightEyebrow}</span>

          <h3>{insightTitle}</h3>

          <p>{insightBody}</p>
        </div>
      </aside>
    </section>
  );
}

export default CoursePerformance;
