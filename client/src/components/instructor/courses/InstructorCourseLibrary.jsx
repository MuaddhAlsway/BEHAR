
import { useMemo } from "react";
import {
  ArrowUpRight,
  ArchiveRestore,
  BookOpen,
  CheckCircle2,
  Clock3,
  FilePenLine,
  Layers3,
  Star,
  UsersRound,
} from "lucide-react";

import "../../../styles/instructor/instructor-course-library.css";
import ForAll from "../../../assets/ForAll.png";
import CourseActions from "./CourseActions";

// ==========================================
// LOCALIZATION
// ==========================================

const COPY = {
  en: {
    eyebrow: "COURSE STUDIO / YOUR COLLECTION",
    title: "Courses you've created",
    description:
      "A curated view of your teaching portfolio.",
    courseCount: "courses",
    published: "Published",
    draft: "Draft",
    pending: "Pending review",
    archived: "Archived",
    students: "students",
    noEnrollments: "Not published",
    ready: "ready",
    rating: "Course rating",
    progress: "Course readiness",
    loading: "Loading your courses",
    empty: "Your course library is empty",
    emptyDescription:
      "Your courses will appear here once you start creating them.",
    unknownCategory: "General",
    unknownLevel: "All levels",
    previewUnavailable:
      "Course management actions are coming soon",
  },
  ar: {
    eyebrow: "استوديو الدورات / مجموعتك التعليمية",
    title: "الدورات التي أنشأتها",
    description:
      "استعرض مجموعتك التعليمية وتابع أداء دوراتك.",
    courseCount: "دورات",
    published: "منشورة",
    draft: "مسودة",
    pending: "بانتظار المراجعة",
    archived: "مؤرشفة",
    students: "طالب",
    noEnrollments: "غير منشورة",
    ready: "مكتملة",
    rating: "تقييم الدورة",
    progress: "جاهزية الدورة",
    loading: "جارٍ تحميل دوراتك",
    empty: "مكتبة دوراتك فارغة",
    emptyDescription:
      "ستظهر دوراتك هنا بمجرد البدء في إنشائها.",
    unknownCategory: "عام",
    unknownLevel: "جميع المستويات",
    previewUnavailable:
      "أدوات إدارة الدورات متاحة قريبًا",
  },
};

// ==========================================
// DEMO COURSES
//
// Replace with instructor API response.
// Five published, two drafts, one pending.
// Published enrollments total: 2,480.
// ==========================================

export const DEMO_INSTRUCTOR_COURSES = [
  {
    id: "course-001",
    slug: "modern-react-development",
    title: "Modern React Development",
    titleAr: "تطوير تطبيقات React الحديثة",
    category: "Web Development",
    categoryAr: "تطوير الويب",
    level: "Advanced",
    levelAr: "متقدم",
    status: "published",
    students: 1120,
    rating: 4.9,
    progress: 100,
    artwork: "react",
  },
  {
    id: "course-002",
    slug: "digital-product-design",
    title: "Digital Product Design",
    titleAr: "تصميم المنتجات الرقمية",
    category: "Design",
    categoryAr: "التصميم",
    level: "Intermediate",
    levelAr: "متوسط",
    status: "published",
    students: 840,
    rating: 4.8,
    progress: 100,
    artwork: "design",
  },
  {
    id: "course-003",
    slug: "nodejs-architecture",
    title: "Node.js Architecture",
    titleAr: "هندسة تطبيقات Node.js",
    category: "Backend Engineering",
    categoryAr: "هندسة الواجهات الخلفية",
    level: "Advanced",
    levelAr: "متقدم",
    status: "published",
    students: 520,
    rating: 4.6,
    progress: 100,
    artwork: "backend",
  },
  {
    id: "course-004",
    slug: "typescript-fundamentals",
    title: "TypeScript Fundamentals",
    titleAr: "أساسيات TypeScript",
    category: "Web Development",
    categoryAr: "تطوير الويب",
    level: "Beginner",
    levelAr: "مبتدئ",
    status: "published",
    students: 0,
    rating: null,
    progress: 100,
    artwork: "typescript",
  },
  {
    id: "course-005",
    slug: "product-strategy",
    title: "Product Strategy Essentials",
    titleAr: "أساسيات استراتيجية المنتجات",
    category: "Business",
    categoryAr: "الأعمال",
    level: "Intermediate",
    levelAr: "متوسط",
    status: "published",
    students: 0,
    rating: null,
    progress: 100,
    artwork: "strategy",
  },
  {
    id: "course-006",
    slug: "ai-product-engineering",
    title: "AI Product Engineering",
    titleAr: "هندسة المنتجات بالذكاء الاصطناعي",
    category: "Artificial Intelligence",
    categoryAr: "الذكاء الاصطناعي",
    level: "Advanced",
    levelAr: "متقدم",
    status: "draft",
    students: 0,
    rating: null,
    progress: 65,
    artwork: "ai",
  },
  {
    id: "course-007",
    slug: "advanced-css-systems",
    title: "Advanced CSS Systems",
    titleAr: "أنظمة CSS المتقدمة",
    category: "Web Development",
    categoryAr: "تطوير الويب",
    level: "Advanced",
    levelAr: "متقدم",
    status: "draft",
    students: 0,
    rating: null,
    progress: 38,
    artwork: "css",
  },
  {
    id: "course-008",
    slug: "design-systems-masterclass",
    title: "Design Systems Masterclass",
    titleAr: "دورة احتراف أنظمة التصميم",
    category: "Design",
    categoryAr: "التصميم",
    level: "Advanced",
    levelAr: "متقدم",
    status: "pending",
    students: 0,
    rating: null,
    progress: 100,
    artwork: "systems",
  },
];

// ==========================================
// HELPERS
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

function localizedValue(course, key, locale, fallback) {
  const arabicKey = `${key}Ar`;

  if (locale === "ar" && course?.[arabicKey]) {
    return course[arabicKey];
  }

  return course?.[key] || fallback;
}

// ==========================================
// STATUS CONFIGURATION
// ==========================================

const STATUS_ICONS = {
  published: CheckCircle2,
  draft: FilePenLine,
  pending: Clock3,
  archived: ArchiveRestore,
};

// ==========================================
// COURSE CARD
// ==========================================

function InstructorCourseCard({
  course,
  locale,
  t,
  onUpdateCourse,
  onDuplicateCourse,
  onChangeCourseStatus,
}) {
  const status = ["published", "draft", "pending", "archived"].includes(
    course.status
  )
    ? course.status
    : "draft";

  const StatusIcon = STATUS_ICONS[status];

  const title = localizedValue(
    course,
    "title",
    locale,
    "Untitled course"
  );

  const category = localizedValue(
    course,
    "category",
    locale,
    t.unknownCategory
  );

  const level = localizedValue(
    course,
    "level",
    locale,
    t.unknownLevel
  );

  const students = safeNumber(course.students);
  const progress = Math.min(100, safeNumber(course.progress));

  const rating =
    typeof course.rating === "number" &&
    Number.isFinite(course.rating) &&
    course.rating >= 0 &&
    course.rating <= 5
      ? course.rating
      : null;

  const artwork = [
    "react",
    "design",
    "backend",
    "typescript",
    "strategy",
    "ai",
    "css",
    "systems",
  ].includes(course.artwork)
    ? course.artwork
    : "react";

  return (
    <article className="icl-card">
      <div className={`icl-artwork icl-artwork--${artwork}`}>
        <img
          className="icl-artwork-image"
          src={ForAll}
          alt=""
          loading="lazy"
          decoding="async"
        />
        <span className="icl-artwork-category">
          {category}
        </span>

        <span
          className={`icl-status icl-status--${status}`}
        >
          <StatusIcon size={13} aria-hidden="true" />
          {t[status]}
        </span>

      </div>

      <CourseActions
        course={course}
        language={locale}
        onUpdate={onUpdateCourse}
        onDuplicate={onDuplicateCourse}
        onStatusChange={onChangeCourseStatus}
      />

      <div className="icl-card-body">
        <div className="icl-card-meta">
          <span>{category}</span>
          <span className="icl-meta-dot" aria-hidden="true" />
          <span>{level}</span>
        </div>

        <h3 className="icl-card-title">
          {title}
        </h3>

        <div className="icl-card-spacer" />

        {status === "published" ? (
          <div className="icl-card-metrics">
            <div className="icl-metric">
              <UsersRound size={15} aria-hidden="true" />
              <span>
                {formatNumber(students, locale)} {t.students}
              </span>
            </div>

            {rating !== null ? (
              <div
                className="icl-metric icl-metric--rating"
                aria-label={`${t.rating}: ${rating.toFixed(1)} / 5`}
              >
                <Star
                  size={14}
                  fill="currentColor"
                  aria-hidden="true"
                />
                <span>{rating.toFixed(1)}</span>
              </div>
            ) : (
              <span className="icl-rating-empty">—</span>
            )}
          </div>
        ) : (
          <div className="icl-readiness">
            <div className="icl-readiness-heading">
              <span>{t.progress}</span>
              <strong>
                {formatNumber(progress, locale)}%
              </strong>
            </div>

            <div
              className="icl-readiness-track"
              role="progressbar"
              aria-label={t.progress}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={progress}
            >
              <span
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        <div className="icl-card-footer">
          <span className="icl-card-code">
            {course.id}
          </span>

          <ArrowUpRight
            size={18}
            aria-hidden="true"
          />
        </div>
      </div>
    </article>
  );
}

// ==========================================
// COURSE LIBRARY
// ==========================================

function InstructorCourseLibrary({
  language = "en",
  courses = DEMO_INSTRUCTOR_COURSES,
  loading = false,
  onUpdateCourse,
  onDuplicateCourse,
  onChangeCourseStatus,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const safeCourses = useMemo(
    () => (Array.isArray(courses) ? courses : []),
    [courses]
  );

  return (
    <section
      className="instructor-course-library"
      aria-labelledby="instructor-course-library-title"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
      aria-busy={loading}
    >
      <div className="icl-heading">
        <div className="icl-heading-copy">
          <div className="icl-eyebrow">
            <Layers3 size={15} aria-hidden="true" />
            <span>{t.eyebrow}</span>
          </div>

          <h2 id="instructor-course-library-title">
            {t.title}
          </h2>

          <p>{t.description}</p>
        </div>

        <div className="icl-count">
          <BookOpen size={15} aria-hidden="true" />
          <span>
            {formatNumber(safeCourses.length, locale)}{" "}
            {t.courseCount}
          </span>
        </div>
      </div>

      {loading ? (
        <div
          className="icl-grid"
          role="status"
          aria-label={t.loading}
        >
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="icl-skeleton"
              aria-hidden="true"
            >
              <div className="icl-skeleton-artwork" />
              <div className="icl-skeleton-body">
                <div className="icl-skeleton-line short" />
                <div className="icl-skeleton-line" />
                <div className="icl-skeleton-line medium" />
              </div>
            </div>
          ))}
        </div>
      ) : safeCourses.length === 0 ? (
        <div className="icl-empty">
          <BookOpen size={30} aria-hidden="true" />
          <h3>{t.empty}</h3>
          <p>{t.emptyDescription}</p>
        </div>
      ) : (
        <div className="icl-grid">
          {safeCourses.map((course) => (
            <InstructorCourseCard
              key={course.id}
              course={course}
              locale={locale}
              t={t}
              onUpdateCourse={onUpdateCourse}
              onDuplicateCourse={onDuplicateCourse}
              onChangeCourseStatus={onChangeCourseStatus}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default InstructorCourseLibrary;
