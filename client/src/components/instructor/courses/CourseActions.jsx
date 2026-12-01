
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  MoreHorizontal,
  Eye,
  Pencil,
  Copy,
  Archive,
  ArchiveRestore,
  Send,
  Undo2,
  FilePenLine,
  X,
  Check,
  AlertTriangle,
  UsersRound,
  Star,
} from "lucide-react";

import "../../../styles/instructor/course-actions.css";

const COPY = {
  en: {
    menu: "Course actions",
    preview: "Preview course",
    edit: "Edit details",
    duplicate: "Duplicate course",
    archive: "Archive course",
    restore: "Restore course",
    submit: "Submit for review",
    withdraw: "Withdraw submission",
    unpublish: "Unpublish course",
    close: "Close",
    cancel: "Cancel",
    save: "Save changes",
    confirm: "Confirm action",
    title: "Course title",
    titleAr: "Arabic course title",
    category: "Category",
    categoryAr: "Arabic category",
    level: "Level",
    levelAr: "Arabic level",
    status: "Publishing status",
    students: "Enrollments",
    rating: "Rating",
    previewTitle: "Course preview",
    editTitle: "Edit course details",
    archiveTitle: "Archive this course?",
    archiveDescription:
      "The course will be removed from the active library. Existing enrollment records will be preserved in this demo.",
    restoreTitle: "Restore this course?",
    restoreDescription:
      "The course will return to the library as a draft. You can submit it for review again.",
    submitTitle: "Submit for review?",
    submitDescription:
      "Your course will enter the review queue. An administrator must approve it before publication.",
    withdrawTitle: "Withdraw this submission?",
    withdrawDescription:
      "The course will return to draft status.",
    unpublishTitle: "Unpublish this course?",
    unpublishDescription:
      "The course will return to draft status and no longer appear as published. Existing enrollments will be retained.",
    published: "Published",
    draft: "Draft",
    pending: "Pending review",
    archived: "Archived",
    required: "A course title is required.",
    note: "Preview only — student learning content is not loaded.",
    archivedNote: "Restore this course before editing it.",
  },
  ar: {
    menu: "إجراءات الدورة",
    preview: "معاينة الدورة",
    edit: "تعديل التفاصيل",
    duplicate: "نسخ الدورة",
    archive: "أرشفة الدورة",
    restore: "استعادة الدورة",
    submit: "إرسال للمراجعة",
    withdraw: "سحب طلب المراجعة",
    unpublish: "إلغاء نشر الدورة",
    close: "إغلاق",
    cancel: "إلغاء",
    save: "حفظ التغييرات",
    confirm: "تأكيد الإجراء",
    title: "عنوان الدورة",
    titleAr: "عنوان الدورة بالعربية",
    category: "التصنيف",
    categoryAr: "التصنيف بالعربية",
    level: "المستوى",
    levelAr: "المستوى بالعربية",
    status: "حالة النشر",
    students: "التسجيلات",
    rating: "التقييم",
    previewTitle: "معاينة الدورة",
    editTitle: "تعديل تفاصيل الدورة",
    archiveTitle: "أرشفة هذه الدورة؟",
    archiveDescription:
      "ستُزال الدورة من المكتبة النشطة، مع الاحتفاظ بسجلات التسجيل في هذا النموذج التجريبي.",
    restoreTitle: "استعادة هذه الدورة؟",
    restoreDescription:
      "ستعود الدورة إلى المكتبة كمسودة، ويمكن إرسالها للمراجعة مجددًا.",
    submitTitle: "إرسال الدورة للمراجعة؟",
    submitDescription:
      "ستنتقل الدورة إلى قائمة المراجعة، ويجب أن يوافق المسؤول عليها قبل نشرها.",
    withdrawTitle: "سحب طلب المراجعة؟",
    withdrawDescription:
      "ستعود الدورة إلى حالة المسودة.",
    unpublishTitle: "إلغاء نشر هذه الدورة؟",
    unpublishDescription:
      "ستعود الدورة إلى المسودة ولن تظهر كدورة منشورة، مع الاحتفاظ بالتسجيلات السابقة.",
    published: "منشورة",
    draft: "مسودة",
    pending: "بانتظار المراجعة",
    archived: "مؤرشفة",
    required: "عنوان الدورة مطلوب.",
    note: "معاينة فقط — محتوى الدروس غير محمّل.",
    archivedNote: "استعد الدورة قبل تعديلها.",
  },
};

const CONFIRMATIONS = {
  archive: {
    title: "archiveTitle",
    description: "archiveDescription",
  },
  restore: {
    title: "restoreTitle",
    description: "restoreDescription",
  },
  submit: {
    title: "submitTitle",
    description: "submitDescription",
  },
  withdraw: {
    title: "withdrawTitle",
    description: "withdrawDescription",
  },
  unpublish: {
    title: "unpublishTitle",
    description: "unpublishDescription",
  },
};

const EDIT_FIELDS = [
  ["title", "title"],
  ["titleAr", "titleAr"],
  ["category", "category"],
  ["categoryAr", "categoryAr"],
  ["level", "level"],
  ["levelAr", "levelAr"],
];

function CourseActions({
  course,
  language = "en",
  onUpdate,
  onDuplicate,
  onStatusChange,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const [menuOpen, setMenuOpen] = useState(false);
  const [menuPosition, setMenuPosition] = useState(null);
  const [dialog, setDialog] = useState(null);
  const [form, setForm] = useState({});
  const [error, setError] = useState("");
  const triggerRef = useRef(null);
  const dialogRef = useRef(null);

  const title =
    locale === "ar"
      ? course.titleAr || course.title
      : course.title;

  const status = course.status;

  useEffect(() => {
    if (!dialog) return;

    const dialogNode = dialogRef.current;
    const focusableSelector = 'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    requestAnimationFrame(() => {
      dialogNode?.querySelector(focusableSelector)?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setDialog(null);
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

    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      triggerRef.current?.focus();
    };
  }, [dialog]);

  const openDialog = (type) => {
    setMenuOpen(false);
    setError("");
    setForm({ ...course });
    setDialog(type);
  };

  const closeDialog = () => {
    setDialog(null);
    setError("");
  };

  const saveCourse = (event) => {
    event.preventDefault();

    if (!form.title?.trim()) {
      setError(t.required);
      return;
    }

    const updates = {};

    for (const [key] of EDIT_FIELDS) {
      updates[key] = String(form[key] ?? "").trim();
    }

    onUpdate?.(course.id, updates);
    closeDialog();
  };

  const confirmAction = () => {
    if (!CONFIRMATIONS[dialog]) return;

    const nextStatus = {
      archive: "archived",
      restore: "draft",
      submit: "pending",
      withdraw: "draft",
      unpublish: "draft",
    }[dialog];

    onStatusChange?.(course.id, nextStatus);
    closeDialog();
  };

  const actions = [
    {
      id: "preview",
      label: t.preview,
      icon: Eye,
      onClick: () => openDialog("preview"),
    },
    ...(status !== "archived"
      ? [
          {
            id: "edit",
            label: t.edit,
            icon: Pencil,
            onClick: () => openDialog("edit"),
          },
          {
            id: "duplicate",
            label: t.duplicate,
            icon: Copy,
            onClick: () => {
              setMenuOpen(false);
              onDuplicate?.(course.id);
            },
          },
        ]
      : []),
    ...(status === "draft"
      ? [
          {
            id: "submit",
            label: t.submit,
            icon: Send,
            onClick: () => openDialog("submit"),
          },
        ]
      : []),
    ...(status === "pending"
      ? [
          {
            id: "withdraw",
            label: t.withdraw,
            icon: Undo2,
            onClick: () => openDialog("withdraw"),
          },
        ]
      : []),
    ...(status === "published"
      ? [
          {
            id: "unpublish",
            label: t.unpublish,
            icon: FilePenLine,
            onClick: () => openDialog("unpublish"),
          },
        ]
      : []),
    {
      id: status === "archived" ? "restore" : "archive",
      label: status === "archived" ? t.restore : t.archive,
      icon: status === "archived" ? ArchiveRestore : Archive,
      onClick: () =>
        openDialog(status === "archived" ? "restore" : "archive"),
      danger: status !== "archived",
    },
  ];

  const confirmation = CONFIRMATIONS[dialog];

  return (
    <div
      className="course-actions"
      dir={locale === "ar" ? "rtl" : "ltr"}
    >
      <button
        type="button"
        className="course-actions-trigger"
        aria-label={`${t.menu}: ${title}`}
        aria-expanded={menuOpen}
        aria-haspopup="menu"
        onClick={(event) => {
          const trigger = event.currentTarget;
          triggerRef.current = trigger;
          const rect = trigger.getBoundingClientRect();
          setMenuPosition({
            top: rect.bottom + 7,
            left: Math.max(8, rect.right - 225),
          });
          setMenuOpen((value) => !value);
        }}
      >
        <MoreHorizontal size={20} aria-hidden="true" />
      </button>

      {menuOpen && typeof document !== "undefined" && createPortal(
        <>
          <button
            type="button"
            className="course-actions-dismiss"
            aria-label={t.close}
            onClick={() => setMenuOpen(false)}
          />

          <div
            className="course-actions-menu"
            role="menu"
            dir={locale === "ar" ? "rtl" : "ltr"}
            style={{ top: menuPosition?.top, left: menuPosition?.left }}
          >
            {actions.map((action) => {
              const Icon = action.icon;

              return (
                <button
                  type="button"
                  role="menuitem"
                  key={action.id}
                  className={
                    action.danger
                      ? "course-actions-item is-danger"
                      : "course-actions-item"
                  }
                  onClick={action.onClick}
                >
                  <Icon size={16} aria-hidden="true" />
                  <span>{action.label}</span>
                </button>
              );
            })}
          </div>
        </>,
        document.body,
      )}

      {dialog && typeof document !== "undefined" && createPortal(
        (
        <div
          className="course-actions-modal-backdrop"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeDialog();
            }
          }}
        >
          <div
            className="course-actions-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="course-actions-dialog-title"
            dir={locale === "ar" ? "rtl" : "ltr"}
            ref={dialogRef}
            tabIndex={-1}
          >
            <div className="course-actions-modal-header">
              <div>
                <span className="course-actions-eyebrow">
                  BEHAR / COURSE STUDIO
                </span>

                <h2 id="course-actions-dialog-title">
                  {dialog === "preview"
                    ? t.previewTitle
                    : dialog === "edit"
                      ? t.editTitle
                      : t[confirmation?.title]}
                </h2>
              </div>

              <button
                type="button"
                className="course-actions-close"
                onClick={closeDialog}
                aria-label={t.close}
              >
                <X size={19} />
              </button>
            </div>

            {dialog === "preview" && (
              <div className="course-actions-preview">
                <div className="course-actions-preview-cover">
                  <span>BEHAR / LEARNING EXPERIENCE</span>
                  <h3>{title}</h3>
                </div>

                <div className="course-actions-preview-details">
                  <p>
                    <strong>{t.status}:</strong>{" "}
                    {t[status] || status}
                  </p>
                  <p>
                    <strong>{t.category}:</strong>{" "}
                    {locale === "ar"
                      ? course.categoryAr || course.category
                      : course.category}
                  </p>
                  <p>
                    <strong>{t.level}:</strong>{" "}
                    {locale === "ar"
                      ? course.levelAr || course.level
                      : course.level}
                  </p>
                  <p>
                    <UsersRound size={15} />
                    {Number(course.students || 0).toLocaleString(
                      locale === "ar" ? "ar-SA" : "en-US"
                    )}{" "}
                    {t.students}
                  </p>

                  {Number.isFinite(course.rating) && (
                    <p>
                      <Star size={15} />
                      {course.rating.toFixed(1)} / 5
                    </p>
                  )}
                </div>

                <p className="course-actions-note">{t.note}</p>
              </div>
            )}

            {dialog === "edit" && (
              <form
                id="course-actions-edit-form"
                className="course-actions-form"
                onSubmit={saveCourse}
              >
                {EDIT_FIELDS.map(([key, label]) => (
                  <label key={key}>
                    <span>{t[label]}</span>

                    <input
                      value={form[key] ?? ""}
                      onChange={(event) => {
                        setForm((previous) => ({
                          ...previous,
                          [key]: event.target.value,
                        }));
                      }}
                      dir={key.endsWith("Ar") ? "rtl" : "ltr"}
                      maxLength={160}
                      required={key === "title"}
                    />
                  </label>
                ))}

                {error && (
                  <p className="course-actions-error" role="alert">
                    {error}
                  </p>
                )}
              </form>
            )}

            {confirmation && (
              <div className="course-actions-confirmation">
                <AlertTriangle
                  size={24}
                  aria-hidden="true"
                />

                <p>{t[confirmation.description]}</p>

                <strong>{title}</strong>
              </div>
            )}

            {dialog !== "preview" && <div className="course-actions-modal-footer">
              <button
                type="button"
                className="course-actions-secondary"
                onClick={closeDialog}
              >
                {t.cancel}
              </button>

              {dialog === "edit" && (
                <button
                  type="submit"
                  form="course-actions-edit-form"
                  className="course-actions-primary"
                >
                  <Check size={16} />
                  {t.save}
                </button>
              )}

              {confirmation && (
                <button
                  type="button"
                  className={
                    dialog === "archive"
                      ? "course-actions-primary is-danger"
                      : "course-actions-primary"
                  }
                  onClick={confirmAction}
                >
                  <Check size={16} />
                  {t.confirm}
                </button>
              )}
            </div>}
          </div>
        </div>
        ),
        document.body,
      )}
    </div>
  );
}

export default CourseActions;
