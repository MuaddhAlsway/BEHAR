
import { useMemo } from "react";
import { Link } from "react-router-dom";

import {
  ArrowUpRight,
  CheckCircle2,
  GraduationCap,
  Plus,
} from "lucide-react";

import "../../../styles/instructor/overview-header.css";

// ==========================================
// TRANSLATIONS
// ==========================================

const COPY = {
  en: {
    eyebrow: "INSTRUCTOR WORKSPACE / 01",
    subtitle: "Your teaching space, your impact.",
    description:
      "Every lesson you create moves someone forward. Here's where your teaching journey stands today.",
    morning: "Good morning",
    afternoon: "Good afternoon",
    evening: "Good evening",
    createCourse: "Create a course",
    viewCourses: "View my courses",
    active: "Instructor account active",
    pending: "Instructor account pending",
    portal: "BEHAR / EDUCATOR PORTAL",
  },

  ar: {
    eyebrow: "مساحة عمل المدرب / ٠١",
    subtitle: "مساحتك التعليمية، وأثرك المستمر.",
    description:
      "كل درس تقدمه يصنع فرقًا في رحلة أحدهم. إليك نظرة على مسيرتك التعليمية اليوم.",
    morning: "صباح الخير",
    afternoon: "مساء الخير",
    evening: "مساء الخير",
    createCourse: "إنشاء دورة جديدة",
    viewCourses: "عرض دوراتي",
    active: "حساب المدرب نشط",
    pending: "حساب المدرب قيد المراجعة",
    portal: "بحار / بوابة المدربين",
  },
};

// ==========================================
// GREETING HELPERS
// ==========================================

function getGreetingKey(hour) {
  if (hour < 12) return "morning";
  if (hour < 18) return "afternoon";
  return "evening";
}

function getDisplayName(name, language) {
  if (typeof name !== "string" || !name.trim()) {
    return language === "ar" ? "مدربنا" : "Instructor";
  }

  return name.trim().split(/\s+/)[0];
}

// ==========================================
// OVERVIEW HEADER
// ==========================================

function OverviewHeader({
  language = "en",
  instructor = {},
  enableLinks = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const isArabic = locale === "ar";
  const t = COPY[locale];

  const {
    name,
    status = "active",
  } = instructor;

  const isActive = status === "active";

  // ==========================================
  // DATE AND GREETING
  // ==========================================

  const today = useMemo(() => new Date(), []);

  const greetingKey = getGreetingKey(today.getHours());

  const formattedDate = useMemo(() => {
    const dateLocale = isArabic ? "ar-SA" : "en-US";

    return new Intl.DateTimeFormat(dateLocale, {
      weekday: "long",
      day: "numeric",
      month: "short",
      year: "numeric",
    }).format(today);
  }, [today, isArabic]);

  const displayName = getDisplayName(name, locale);

  const basePath = `/${locale}/instructor`;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <section
      className="instructor-overview-header"
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
      aria-labelledby="instructor-overview-heading"
    >
      {/* ==================================
          DECORATIVE ELEMENTS
      ================================== */}

      <div
        className="instructor-overview-header__art"
        aria-hidden="true"
      >
        <span className="instructor-overview-header__orbit instructor-overview-header__orbit--one" />
        <span className="instructor-overview-header__orbit instructor-overview-header__orbit--two" />
        <span className="instructor-overview-header__orbit instructor-overview-header__orbit--three" />
        <span className="instructor-overview-header__art-dot" />
      </div>

      {/* ==================================
          TOP METADATA
      ================================== */}

      <div className="instructor-overview-header__top">
        <div className="instructor-overview-header__identity">
          <span className="instructor-overview-header__icon">
            <GraduationCap
              size={19}
              strokeWidth={1.6}
              aria-hidden="true"
            />
          </span>

          <span className="instructor-overview-header__eyebrow">
            {t.eyebrow}
          </span>
        </div>

        <time
          className="instructor-overview-header__date"
          dateTime={[
            today.getFullYear(),
            String(today.getMonth() + 1).padStart(2, "0"),
            String(today.getDate()).padStart(2, "0"),
          ].join("-")}
        >
          {formattedDate}
        </time>
      </div>

      {/* ==================================
          MAIN CONTENT
      ================================== */}

      <div className="instructor-overview-header__body">
        <p className="instructor-overview-header__subtitle">
          {t.subtitle}
        </p>

        <h1
          id="instructor-overview-heading"
          className="instructor-overview-header__title"
        >
          {t[greetingKey]},{" "}
          <span className="instructor-overview-header__name">
            {displayName}
            <span className="instructor-overview-header__period">
              .
            </span>
          </span>
        </h1>

        <p className="instructor-overview-header__description">
          {t.description}
        </p>

        {/* ==================================
            PRIMARY ACTIONS
        ================================== */}

        <div className="instructor-overview-header__actions">
          {enableLinks ? <Link
            to={`${basePath}/courses/new`}
            className="instructor-overview-header__button instructor-overview-header__button--primary"
          >
            <Plus
              size={17}
              strokeWidth={1.9}
              aria-hidden="true"
            />

            <span>{t.createCourse}</span>
          </Link> : <span
            className="instructor-overview-header__button instructor-overview-header__button--primary"
            aria-disabled="true"
          >
            <Plus size={17} strokeWidth={1.9} aria-hidden="true" />
            <span>{t.createCourse}</span>
          </span>}

          {enableLinks ? <Link
            to={`${basePath}/courses`}
            className="instructor-overview-header__button instructor-overview-header__button--secondary"
          >
            <span>{t.viewCourses}</span>

            <ArrowUpRight
              size={17}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link> : <span
            className="instructor-overview-header__button instructor-overview-header__button--secondary"
            aria-disabled="true"
          >
            <span>{t.viewCourses}</span>
            <ArrowUpRight size={17} strokeWidth={1.8} aria-hidden="true" />
          </span>}
        </div>
      </div>

      {/* ==================================
          BOTTOM METADATA
      ================================== */}

      <div className="instructor-overview-header__bottom">
        <div className="instructor-overview-header__status">
          <CheckCircle2
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          <span>
            {isActive ? t.active : t.pending}
          </span>
        </div>

        <span className="instructor-overview-header__portal">
          {t.portal}
        </span>
      </div>
    </section>
  );
}

export default OverviewHeader;
