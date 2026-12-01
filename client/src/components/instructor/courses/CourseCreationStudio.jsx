
import { useEffect, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  CircleDollarSign,
  ClipboardCheck,
  FileText,
  Film,
  Image as ImageIcon,
  Layers3,
  Plus,
  Save,
  Send,
  Trash2,
  X,
} from "lucide-react";

import "../../../styles/instructor/course-creation-studio.css";

// ==========================================
// P15.02.06 — LOCALIZATION
// ==========================================

const COPY = {
  en: {
    eyebrow: "BEHAR / INSTRUCTOR STUDIO",
    heading: "Create a new course.",
    subtitle:
      "Shape your knowledge into a learning experience.",
    close: "Close studio",
    steps: [
      "Information",
      "Curriculum",
      "Media",
      "Pricing",
      "Review",
    ],
    step: "Step",
    of: "of",
    back: "Back",
    continue: "Continue",
    saveDraft: "Save draft",
    submit: "Submit for review",
    courseTitle: "Course title",
    arabicTitle: "Arabic title",
    description: "Course description",
    arabicDescription: "Arabic description",
    category: "Category",
    categoryAr: "Arabic category",
    level: "Difficulty level",
    language: "Primary language",
    beginner: "Beginner",
    intermediate: "Intermediate",
    advanced: "Advanced",
    english: "English",
    arabic: "Arabic",
    informationTitle: "The foundation.",
    informationDescription:
      "Introduce your course and define its audience.",
    curriculumTitle: "Build the learning journey.",
    curriculumDescription:
      "Organize lessons into meaningful sections.",
    section: "Section",
    sectionTitle: "Section title",
    lessonTitle: "Lesson title",
    lessonType: "Lesson type",
    duration: "Duration (minutes)",
    addSection: "Add section",
    addLesson: "Add lesson",
    removeSection: "Remove section",
    removeLesson: "Remove lesson",
    video: "Video",
    article: "Article",
    quiz: "Quiz",
    assignment: "Assignment",
    mediaTitle: "Make it memorable.",
    mediaDescription:
      "Prepare the visual identity of your course.",
    coverUrl: "Course cover image URL",
    videoUrl: "Promotional video URL",
    instructorIntro: "Instructor introduction",
    mediaNote:
      "This frontend demo accepts URLs. Actual file uploads will be implemented with the backend.",
    pricingTitle: "Define the value.",
    pricingDescription:
      "Choose how students can access your course.",
    free: "Free",
    paid: "Paid",
    price: "Course price (SAR)",
    enrollment: "Enrollment",
    openEnrollment: "Open enrollment",
    closedEnrollment: "Closed enrollment",
    reviewTitle: "Ready for the next chapter?",
    reviewDescription:
      "Review your information before submitting.",
    reviewInfo: "Course information",
    reviewCurriculum: "Curriculum",
    reviewMedia: "Media",
    reviewPricing: "Pricing",
    sections: "Sections",
    lessons: "Lessons",
    noCover: "No cover image provided",
    missing: "Not provided",
    requiredTitle: "An English course title is required.",
    requiredCategory: "A category is required.",
    requiredDescription:
      "A course description is required.",
    requiredCurriculum:
      "Add at least one section with one named lesson.",
    requiredMedia:
      "A course cover image URL is required for review.",
    requiredPrice:
      "Enter a valid price greater than zero.",
    invalidUrl: "Enter a valid HTTPS URL.",
    fixErrors:
      "Complete the required information before submitting.",
    saved: "Course saved as a draft.",
    submitted: "Course submitted for admin review.",
  },

  ar: {
    eyebrow: "بحار / استوديو المدرب",
    heading: "أنشئ دورة جديدة.",
    subtitle:
      "حوّل خبرتك إلى تجربة تعليمية متكاملة.",
    close: "إغلاق الاستوديو",
    steps: [
      "المعلومات",
      "المنهج",
      "الوسائط",
      "التسعير",
      "المراجعة",
    ],
    step: "الخطوة",
    of: "من",
    back: "السابق",
    continue: "التالي",
    saveDraft: "حفظ كمسودة",
    submit: "إرسال للمراجعة",
    courseTitle: "عنوان الدورة",
    arabicTitle: "العنوان بالعربية",
    description: "وصف الدورة",
    arabicDescription: "الوصف بالعربية",
    category: "التصنيف",
    categoryAr: "التصنيف بالعربية",
    level: "مستوى الصعوبة",
    language: "اللغة الأساسية",
    beginner: "مبتدئ",
    intermediate: "متوسط",
    advanced: "متقدم",
    english: "الإنجليزية",
    arabic: "العربية",
    informationTitle: "البداية من هنا.",
    informationDescription:
      "عرّف دورتك وحدد جمهورها المستهدف.",
    curriculumTitle: "صمّم الرحلة التعليمية.",
    curriculumDescription:
      "نظّم الدروس ضمن أقسام واضحة.",
    section: "القسم",
    sectionTitle: "عنوان القسم",
    lessonTitle: "عنوان الدرس",
    lessonType: "نوع الدرس",
    duration: "المدة بالدقائق",
    addSection: "إضافة قسم",
    addLesson: "إضافة درس",
    removeSection: "حذف القسم",
    removeLesson: "حذف الدرس",
    video: "فيديو",
    article: "مقال",
    quiz: "اختبار قصير",
    assignment: "واجب",
    mediaTitle: "اصنع انطباعًا مميزًا.",
    mediaDescription:
      "جهّز الهوية البصرية لدورتك.",
    coverUrl: "رابط صورة الغلاف",
    videoUrl: "رابط الفيديو التعريفي",
    instructorIntro: "نبذة عن المدرب",
    mediaNote:
      "تدعم هذه النسخة روابط الوسائط فقط. سيتم تنفيذ رفع الملفات عند ربط الخادم.",
    pricingTitle: "حدّد قيمة دورتك.",
    pricingDescription:
      "اختر طريقة وصول الطلاب إلى الدورة.",
    free: "مجانية",
    paid: "مدفوعة",
    price: "سعر الدورة (ريال)",
    enrollment: "التسجيل",
    openEnrollment: "التسجيل مفتوح",
    closedEnrollment: "التسجيل مغلق",
    reviewTitle: "هل أنت مستعد للخطوة التالية؟",
    reviewDescription:
      "راجع تفاصيل الدورة قبل الإرسال.",
    reviewInfo: "معلومات الدورة",
    reviewCurriculum: "المنهج التعليمي",
    reviewMedia: "الوسائط",
    reviewPricing: "التسعير",
    sections: "أقسام",
    lessons: "دروس",
    noCover: "لم تتم إضافة صورة غلاف",
    missing: "غير متوفر",
    requiredTitle: "عنوان الدورة بالإنجليزية مطلوب.",
    requiredCategory: "التصنيف مطلوب.",
    requiredDescription: "وصف الدورة مطلوب.",
    requiredCurriculum:
      "أضف قسمًا واحدًا على الأقل يحتوي على درس بعنوان.",
    requiredMedia:
      "رابط صورة الغلاف مطلوب لإرسال الدورة للمراجعة.",
    requiredPrice:
      "أدخل سعرًا صالحًا أكبر من صفر.",
    invalidUrl: "أدخل رابط HTTPS صالحًا.",
    fixErrors:
      "أكمل المعلومات المطلوبة قبل إرسال الدورة.",
    saved: "تم حفظ الدورة كمسودة.",
    submitted: "تم إرسال الدورة لمراجعة الإدارة.",
  },
};

// ==========================================
// INITIAL DATA
// ==========================================

const makeLesson = () => ({
  id: crypto.randomUUID(),
  title: "",
  type: "video",
  duration: 10,
});

const makeSection = () => ({
  id: crypto.randomUUID(),
  title: "",
  lessons: [makeLesson()],
});

function createInitialForm() {
  return {
    title: "",
    titleAr: "",
    description: "",
    descriptionAr: "",
    category: "",
    categoryAr: "",
    level: "Beginner",
    language: "en",
    curriculum: [makeSection()],
    coverUrl: "",
    videoUrl: "",
    instructorIntro: "",
    pricingType: "free",
    price: "",
    enrollmentOpen: true,
  };
}

const STEP_ICONS = [
  FileText,
  Layers3,
  ImageIcon,
  CircleDollarSign,
  ClipboardCheck,
];

const STEP_TITLES = [
  ["informationTitle", "informationDescription"],
  ["curriculumTitle", "curriculumDescription"],
  ["mediaTitle", "mediaDescription"],
  ["pricingTitle", "pricingDescription"],
  ["reviewTitle", "reviewDescription"],
];

// ==========================================
// VALIDATION
// ==========================================

function isHttpsUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:";
  } catch {
    return false;
  }
}

function validateSubmission(form, t) {
  const errors = [];

  if (!form.title.trim()) {
    errors.push(t.requiredTitle);
  }

  if (!form.description.trim()) {
    errors.push(t.requiredDescription);
  }

  if (!form.category.trim()) {
    errors.push(t.requiredCategory);
  }

  const hasValidCurriculum =
    form.curriculum.length > 0 &&
    form.curriculum.every(
      (section) =>
        section.title.trim() &&
        section.lessons.length > 0 &&
        section.lessons.every(
          (lesson) => lesson.title.trim()
        )
    );

  if (!hasValidCurriculum) {
    errors.push(t.requiredCurriculum);
  }

  if (!form.coverUrl.trim()) {
    errors.push(t.requiredMedia);
  }

  if (
    [form.coverUrl, form.videoUrl]
      .filter(Boolean)
      .some((url) => !isHttpsUrl(url))
  ) {
    errors.push(t.invalidUrl);
  }

  if (
    form.pricingType === "paid" &&
    (!Number.isFinite(Number(form.price)) ||
      Number(form.price) <= 0)
  ) {
    errors.push(t.requiredPrice);
  }

  return errors;
}

// ==========================================
// COURSE CREATION STUDIO
// ==========================================

function CourseCreationStudio({
  language = "en",
  onClose,
  onSaveCourse,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const [step, setStep] = useState(0);
  const [form, setForm] = useState(createInitialForm);
  const [errors, setErrors] = useState([]);
  const dialogRef = useRef(null);
  const openerRef = useRef(
    typeof document !== "undefined" ? document.activeElement : null
  );

  const update = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
    setErrors([]);
  };

  // ==========================================
  // MODAL KEYBOARD HANDLING
  // ==========================================

  useEffect(() => {
    const dialogNode = dialogRef.current;
    const focusableSelector = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    requestAnimationFrame(() => {
      dialogNode?.querySelector(focusableSelector)?.focus();
    });

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose?.();
        return;
      }

      if (event.key !== "Tab" || !dialogNode) return;
      const focusable = Array.from(dialogNode.querySelectorAll(focusableSelector));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => window.removeEventListener("keydown", handleEscape);
  }, [onClose]);

  useEffect(() => () => openerRef.current?.focus(), []);

  // ==========================================
  // CURRICULUM OPERATIONS
  // ==========================================

  const addSection = () => {
    update("curriculum", [
      ...form.curriculum,
      makeSection(),
    ]);
  };

  const removeSection = (sectionId) => {
    update(
      "curriculum",
      form.curriculum.filter(
        (section) => section.id !== sectionId
      )
    );
  };

  const updateSection = (sectionId, value) => {
    update(
      "curriculum",
      form.curriculum.map((section) =>
        section.id === sectionId
          ? { ...section, title: value }
          : section
      )
    );
  };

  const addLesson = (sectionId) => {
    update(
      "curriculum",
      form.curriculum.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: [
                ...section.lessons,
                makeLesson(),
              ],
            }
          : section
      )
    );
  };

  const removeLesson = (sectionId, lessonId) => {
    update(
      "curriculum",
      form.curriculum.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: section.lessons.filter(
                (lesson) => lesson.id !== lessonId
              ),
            }
          : section
      )
    );
  };

  const updateLesson = (
    sectionId,
    lessonId,
    field,
    value
  ) => {
    update(
      "curriculum",
      form.curriculum.map((section) =>
        section.id === sectionId
          ? {
              ...section,
              lessons: section.lessons.map(
                (lesson) =>
                  lesson.id === lessonId
                    ? {
                        ...lesson,
                        [field]: value,
                      }
                    : lesson
              ),
            }
          : section
      )
    );
  };

  // ==========================================
  // SUBMIT COURSE
  // ==========================================

  const saveCourse = (submitForReview = false) => {
    if (submitForReview) {
      const validationErrors =
        validateSubmission(form, t);

      if (validationErrors.length) {
        setErrors(validationErrors);
        setStep(4);
        return;
      }
    }

    onSaveCourse?.({
      ...form,
      status: submitForReview
        ? "pending"
        : "draft",
    });
  };

  const lessonCount = form.curriculum.reduce(
    (sum, section) => sum + section.lessons.length,
    0
  );

  const StepIcon = STEP_ICONS[step];

  return (
    <div className="ccs-backdrop">
      <section
        className="ccs-studio"
        role="dialog"
        aria-modal="true"
        aria-labelledby="ccs-heading"
        dir={locale === "ar" ? "rtl" : "ltr"}
        lang={locale}
        ref={dialogRef}
        tabIndex={-1}
      >
        {/* ==================================
            HEADER
        ================================== */}

        <header className="ccs-header">
          <div className="ccs-header-copy">
            <span className="ccs-eyebrow">
              {t.eyebrow}
            </span>

            <h2 id="ccs-heading">
              {t.heading}
            </h2>

            <p>{t.subtitle}</p>
          </div>

          <button
            type="button"
            className="ccs-icon-button"
            onClick={onClose}
            aria-label={t.close}
          >
            <X size={20} />
          </button>
        </header>

        {/* ==================================
            STEP NAVIGATION
        ================================== */}

        <nav
          className="ccs-steps"
          aria-label={t.heading}
        >
          {t.steps.map((label, index) => {
            const Icon = STEP_ICONS[index];

            return (
              <button
                key={label}
                type="button"
                className={`ccs-step ${
                  step === index ? "is-active" : ""
                } ${
                  step > index ? "is-complete" : ""
                }`}
                aria-current={
                  step === index ? "step" : undefined
                }
                onClick={() => {
                  setStep(index);
                  setErrors([]);
                }}
              >
                <span className="ccs-step-icon">
                  {step > index ? (
                    <Check size={16} />
                  ) : (
                    <Icon size={16} />
                  )}
                </span>

                <span>{label}</span>
              </button>
            );
          })}
        </nav>

        {/* ==================================
            MAIN CONTENT
        ================================== */}

        <div className="ccs-body">
          <div className="ccs-section-heading">
            <span className="ccs-section-icon">
              <StepIcon size={19} />
            </span>

            <div>
              <span className="ccs-step-number">
                {t.step} {step + 1} {t.of} 5
              </span>

              <h3>{t[STEP_TITLES[step][0]]}</h3>

              <p>{t[STEP_TITLES[step][1]]}</p>
            </div>
          </div>

          {/* ==================================
              STEP 01 — INFORMATION
          ================================== */}

          {step === 0 && (
            <div className="ccs-form-grid">
              <label className="ccs-field">
                <span>{t.courseTitle} *</span>
                <input
                  value={form.title}
                  onChange={(event) =>
                    update(
                      "title",
                      event.target.value
                    )
                  }
                  placeholder="e.g. Modern React Development"
                  maxLength={160}
                />
              </label>

              <label className="ccs-field">
                <span>{t.arabicTitle}</span>
                <input
                  dir="rtl"
                  value={form.titleAr}
                  onChange={(event) =>
                    update(
                      "titleAr",
                      event.target.value
                    )
                  }
                  maxLength={160}
                />
              </label>

              <label className="ccs-field ccs-full">
                <span>{t.description} *</span>
                <textarea
                  rows={4}
                  value={form.description}
                  onChange={(event) =>
                    update(
                      "description",
                      event.target.value
                    )
                  }
                />
              </label>

              <label className="ccs-field ccs-full">
                <span>{t.arabicDescription}</span>
                <textarea
                  dir="rtl"
                  rows={3}
                  value={form.descriptionAr}
                  onChange={(event) =>
                    update(
                      "descriptionAr",
                      event.target.value
                    )
                  }
                />
              </label>

              <label className="ccs-field">
                <span>{t.category} *</span>
                <input
                  value={form.category}
                  onChange={(event) =>
                    update(
                      "category",
                      event.target.value
                    )
                  }
                  placeholder="Web Development"
                />
              </label>

              <label className="ccs-field">
                <span>{t.categoryAr}</span>
                <input
                  dir="rtl"
                  value={form.categoryAr}
                  onChange={(event) =>
                    update(
                      "categoryAr",
                      event.target.value
                    )
                  }
                />
              </label>

              <label className="ccs-field">
                <span>{t.level}</span>
                <div className="ccs-select">
                  <select
                    value={form.level}
                    onChange={(event) =>
                      update(
                        "level",
                        event.target.value
                      )
                    }
                  >
                    <option value="Beginner">
                      {t.beginner}
                    </option>
                    <option value="Intermediate">
                      {t.intermediate}
                    </option>
                    <option value="Advanced">
                      {t.advanced}
                    </option>
                  </select>
                  <ChevronDown size={16} />
                </div>
              </label>

              <label className="ccs-field">
                <span>{t.language}</span>
                <div className="ccs-select">
                  <select
                    value={form.language}
                    onChange={(event) =>
                      update(
                        "language",
                        event.target.value
                      )
                    }
                  >
                    <option value="en">
                      {t.english}
                    </option>
                    <option value="ar">
                      {t.arabic}
                    </option>
                  </select>
                  <ChevronDown size={16} />
                </div>
              </label>
            </div>
          )}

          {/* ==================================
              STEP 02 — CURRICULUM
          ================================== */}

          {step === 1 && (
            <div className="ccs-curriculum">
              {form.curriculum.map(
                (section, sectionIndex) => (
                  <article
                    className="ccs-curriculum-section"
                    key={section.id}
                  >
                    <div className="ccs-curriculum-header">
                      <span>
                        {t.section}{" "}
                        {sectionIndex + 1}
                      </span>

                      <button
                        type="button"
                        className="ccs-text-danger"
                        onClick={() =>
                          removeSection(section.id)
                        }
                        aria-label={t.removeSection}
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>

                    <input
                      className="ccs-section-input"
                      value={section.title}
                      placeholder={t.sectionTitle}
                      onChange={(event) =>
                        updateSection(
                          section.id,
                          event.target.value
                        )
                      }
                    />

                    <div className="ccs-lessons">
                      {section.lessons.map(
                        (lesson, lessonIndex) => (
                          <div
                            className="ccs-lesson"
                            key={lesson.id}
                          >
                            <span className="ccs-lesson-index">
                              {lessonIndex + 1}
                            </span>

                            <input
                              aria-label={t.lessonTitle}
                              placeholder={t.lessonTitle}
                              value={lesson.title}
                              onChange={(event) =>
                                updateLesson(
                                  section.id,
                                  lesson.id,
                                  "title",
                                  event.target.value
                                )
                              }
                            />

                            <select
                              aria-label={t.lessonType}
                              value={lesson.type}
                              onChange={(event) =>
                                updateLesson(
                                  section.id,
                                  lesson.id,
                                  "type",
                                  event.target.value
                                )
                              }
                            >
                              <option value="video">
                                {t.video}
                              </option>
                              <option value="article">
                                {t.article}
                              </option>
                              <option value="quiz">
                                {t.quiz}
                              </option>
                              <option value="assignment">
                                {t.assignment}
                              </option>
                            </select>

                            <input
                              type="number"
                              min="0"
                              max="600"
                              aria-label={t.duration}
                              value={lesson.duration}
                              onChange={(event) =>
                                updateLesson(
                                  section.id,
                                  lesson.id,
                                  "duration",
                                  event.target.value
                                )
                              }
                            />

                            <button
                              type="button"
                              className="ccs-text-danger"
                              aria-label={t.removeLesson}
                              onClick={() =>
                                removeLesson(
                                  section.id,
                                  lesson.id
                                )
                              }
                            >
                              <Trash2 size={15} />
                            </button>
                          </div>
                        )
                      )}
                    </div>

                    <button
                      type="button"
                      className="ccs-add-inline"
                      onClick={() =>
                        addLesson(section.id)
                      }
                    >
                      <Plus size={15} />
                      {t.addLesson}
                    </button>
                  </article>
                )
              )}

              <button
                type="button"
                className="ccs-add-section"
                onClick={addSection}
              >
                <Plus size={17} />
                {t.addSection}
              </button>
            </div>
          )}

          {/* ==================================
              STEP 03 — MEDIA
          ================================== */}

          {step === 2 && (
            <div className="ccs-media-layout">
              <div className="ccs-media-preview">
                {form.coverUrl &&
                isHttpsUrl(form.coverUrl) ? (
                  <img
                    src={form.coverUrl}
                    alt=""
                    onError={(event) => {
                      event.currentTarget.style.display =
                        "none";
                    }}
                  />
                ) : (
                  <div className="ccs-media-placeholder">
                    <ImageIcon size={32} />
                    <span>{t.noCover}</span>
                  </div>
                )}
              </div>

              <div className="ccs-media-fields">
                <label className="ccs-field">
                  <span>{t.coverUrl}</span>
                  <input
                    type="url"
                    value={form.coverUrl}
                    onChange={(event) =>
                      update(
                        "coverUrl",
                        event.target.value
                      )
                    }
                    placeholder="https://..."
                  />
                </label>

                <label className="ccs-field">
                  <span>{t.videoUrl}</span>
                  <input
                    type="url"
                    value={form.videoUrl}
                    onChange={(event) =>
                      update(
                        "videoUrl",
                        event.target.value
                      )
                    }
                    placeholder="https://..."
                  />
                </label>

                <label className="ccs-field">
                  <span>{t.instructorIntro}</span>
                  <textarea
                    rows={4}
                    value={form.instructorIntro}
                    onChange={(event) =>
                      update(
                        "instructorIntro",
                        event.target.value
                      )
                    }
                  />
                </label>

                <p className="ccs-media-note">
                  <Film size={16} />
                  {t.mediaNote}
                </p>
              </div>
            </div>
          )}

          {/* ==================================
              STEP 04 — PRICING
          ================================== */}

          {step === 3 && (
            <div className="ccs-pricing">
              <div className="ccs-choice-grid">
                {["free", "paid"].map((type) => (
                  <button
                    key={type}
                    type="button"
                    className={`ccs-choice ${
                      form.pricingType === type
                        ? "is-selected"
                        : ""
                    }`}
                    aria-pressed={
                      form.pricingType === type
                    }
                    onClick={() =>
                      update("pricingType", type)
                    }
                  >
                    <CircleDollarSign size={22} />
                    <strong>{t[type]}</strong>
                    {form.pricingType === type && (
                      <Check size={17} />
                    )}
                  </button>
                ))}
              </div>

              {form.pricingType === "paid" && (
                <label className="ccs-field">
                  <span>{t.price}</span>
                  <input
                    type="number"
                    min="1"
                    step="0.01"
                    value={form.price}
                    onChange={(event) =>
                      update(
                        "price",
                        event.target.value
                      )
                    }
                  />
                </label>
              )}

              <label className="ccs-field">
                <span>{t.enrollment}</span>

                <div className="ccs-select">
                  <select
                    value={
                      form.enrollmentOpen
                        ? "open"
                        : "closed"
                    }
                    onChange={(event) =>
                      update(
                        "enrollmentOpen",
                        event.target.value === "open"
                      )
                    }
                  >
                    <option value="open">
                      {t.openEnrollment}
                    </option>
                    <option value="closed">
                      {t.closedEnrollment}
                    </option>
                  </select>

                  <ChevronDown size={16} />
                </div>
              </label>
            </div>
          )}

          {/* ==================================
              STEP 05 — REVIEW
          ================================== */}

          {step === 4 && (
            <div className="ccs-review">
              <div className="ccs-review-card">
                <span>{t.reviewInfo}</span>
                <strong>
                  {form.title || t.missing}
                </strong>
                <p>
                  {form.category || t.missing} /{" "}
                  {form.level}
                </p>
              </div>

              <div className="ccs-review-card">
                <span>{t.reviewCurriculum}</span>
                <strong>
                  {form.curriculum.length}{" "}
                  {t.sections}
                </strong>
                <p>
                  {lessonCount} {t.lessons}
                </p>
              </div>

              <div className="ccs-review-card">
                <span>{t.reviewMedia}</span>
                <strong>
                  {form.coverUrl
                    ? t.coverUrl
                    : t.noCover}
                </strong>
                <p>
                  {form.videoUrl
                    ? t.videoUrl
                    : t.missing}
                </p>
              </div>

              <div className="ccs-review-card">
                <span>{t.reviewPricing}</span>
                <strong>
                  {form.pricingType === "free"
                    ? t.free
                    : `${form.price || 0} SAR`}
                </strong>
                <p>
                  {form.enrollmentOpen
                    ? t.openEnrollment
                    : t.closedEnrollment}
                </p>
              </div>

              {errors.length > 0 && (
                <div
                  className="ccs-errors"
                  role="alert"
                >
                  <strong>{t.fixErrors}</strong>

                  <ul>
                    {errors.map((error, index) => (
                      <li key={index}>{error}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>

        {/* ==================================
            FOOTER
        ================================== */}

        <footer className="ccs-footer">
          <button
            type="button"
            className="ccs-secondary"
            onClick={() =>
              setStep((current) =>
                Math.max(0, current - 1)
              )
            }
            disabled={step === 0}
          >
            {locale === "ar" ? (
              <ArrowRight size={16} />
            ) : (
              <ArrowLeft size={16} />
            )}
            {t.back}
          </button>

          <div className="ccs-footer-actions">
            <button
              type="button"
              className="ccs-save"
              onClick={() => saveCourse(false)}
            >
              <Save size={16} />
              {t.saveDraft}
            </button>

            {step < 4 ? (
              <button
                type="button"
                className="ccs-primary"
                onClick={() =>
                  setStep((current) =>
                    Math.min(4, current + 1)
                  )
                }
              >
                {t.continue}

                {locale === "ar" ? (
                  <ArrowLeft size={16} />
                ) : (
                  <ArrowRight size={16} />
                )}
              </button>
            ) : (
              <button
                type="button"
                className="ccs-primary"
                onClick={() => saveCourse(true)}
              >
                <Send size={16} />
                {t.submit}
              </button>
            )}
          </div>
        </footer>
      </section>
    </div>
  );
}

export default CourseCreationStudio;
