
import { useMemo } from "react";
import {
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  LockKeyhole,
  Plus,
} from "lucide-react";

import "../../../styles/instructor/course-management-header.css";

const COPY = {
  en: {
    eyebrow: "COURSE STUDIO / 01",
    title: "Your courses. Your impact.",
    description:
      "Build, organize, and manage your learning experiences from one place.",
    courses: "courses in your workspace",
    singleCourse: "course in your workspace",
    create: "Create course",
    unavailable: "Course creation is coming soon",
    ready: "Your teaching workspace is ready",
    manage: "Manage your learning experiences",
  },
  ar: {
    eyebrow: "استوديو الدورات / ٠١",
    title: "دوراتك. أثرك.",
    description:
      "أنشئ تجارب تعليمية مميزة ونظّم دوراتك وأدرها من مكان واحد.",
    courses: "دورات في مساحة عملك",
    singleCourse: "دورة في مساحة عملك",
    create: "إنشاء دورة",
    unavailable: "إنشاء الدورات متاح قريبًا",
    ready: "مساحة التدريس الخاصة بك جاهزة",
    manage: "إدارة تجاربك التعليمية",
  },
};

const DEMO_COURSE_COUNT = 8;

function CourseManagementHeader({
  language = "en",
  courseCount = DEMO_COURSE_COUNT,
  onCreateCourse,
  canCreateCourse = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const safeCount =
    Number.isFinite(courseCount) && courseCount >= 0
      ? Math.floor(courseCount)
      : 0;

  const formattedCount = useMemo(
    () =>
      new Intl.NumberFormat(
        locale === "ar" ? "ar-SA" : "en-US",
        { minimumIntegerDigits: 2 }
      ).format(safeCount),
    [locale, safeCount]
  );

  const createEnabled =
    canCreateCourse && typeof onCreateCourse === "function";

  return (
    <section
      className="course-management-header"
      aria-labelledby="course-management-title"
      lang={locale}
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <div className="cmh-topline">
        <div className="cmh-eyebrow">
          <BookOpen size={15} aria-hidden="true" />
          <span>{t.eyebrow}</span>
        </div>

        <span className="cmh-index" aria-hidden="true">
          P15 / 02
        </span>
      </div>

      <div className="cmh-main">
        <div className="cmh-content">
          <p className="cmh-kicker">{t.manage}</p>

          <h1 id="course-management-title" className="cmh-title">
            {t.title}
          </h1>

          <p className="cmh-description">
            {t.description}
          </p>
        </div>

        <div className="cmh-action-area">
          <button
            type="button"
            className="cmh-create-button"
            onClick={
              createEnabled ? onCreateCourse : undefined
            }
            disabled={!createEnabled}
            title={
              !createEnabled ? t.unavailable : undefined
            }
          >
            <Plus size={19} aria-hidden="true" />
            <span>{t.create}</span>

            {createEnabled ? (
              <ArrowUpRight
                size={17}
                aria-hidden="true"
              />
            ) : (
              <LockKeyhole
                size={15}
                aria-hidden="true"
              />
            )}
          </button>

          {!createEnabled && (
            <span className="cmh-action-note">
              {t.unavailable}
            </span>
          )}
        </div>
      </div>

      <div className="cmh-bottom">
        <div className="cmh-course-count">
          <span className="cmh-count-number">
            {formattedCount}
          </span>

          <span className="cmh-count-label">
            {safeCount === 1
              ? t.singleCourse
              : t.courses}
          </span>
        </div>

        <div className="cmh-status">
          <CheckCircle2
            size={16}
            aria-hidden="true"
          />
          <span>{t.ready}</span>
        </div>
      </div>
    </section>
  );
}

export default CourseManagementHeader;
