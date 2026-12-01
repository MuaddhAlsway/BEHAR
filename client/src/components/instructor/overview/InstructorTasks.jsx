
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  AlertCircle,
  ArrowUpRight,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Clock3,
  HelpCircle,
  RotateCcw,
} from "lucide-react";

import "../../../styles/instructor/instructor-tasks.css";

// ==========================================
// TRANSLATIONS
// ==========================================

const COPY = {
  en: {
    eyebrow: "INSTRUCTOR WORKFLOW / 06",
    title: "Your next move.",
    description:
      "Focus on what moves your teaching forward.",
    openTasks: "Open tasks",
    highPriority: "High priority",
    inProgress: "Open actions",
    completed: "Completed",
    actionQueue: "Action queue",
    queueDescription:
      "Your teaching responsibilities, organized by priority.",
    all: "All tasks",
    assignments: "Assignments",
    questions: "Questions",
    drafts: "Drafts",
    high: "High",
    medium: "Medium",
    low: "Low",
    complete: "Mark as complete",
    restore: "Restore task",
    view: "View details",
    noTasks: "You're all caught up.",
    noTasksDescription:
      "There are no outstanding tasks in this category.",
    completedTasks: "Completed tasks",
    reset: "Reset demo",
    demo: "Demo tasks",
    taskTypes: {
      assignments: "Assignment review",
      questions: "Student question",
      drafts: "Course draft",
    },
  },

  ar: {
    eyebrow: "سير عمل المدرب / ٠٦",
    title: "خطوتك التالية.",
    description:
      "ركّز على المهام التي تطور تجربتك التعليمية.",
    openTasks: "المهام المفتوحة",
    highPriority: "أولوية عالية",
    inProgress: "إجراءات معلقة",
    completed: "المكتملة",
    actionQueue: "قائمة المهام",
    queueDescription:
      "مسؤولياتك التعليمية مرتبة حسب الأولوية.",
    all: "جميع المهام",
    assignments: "الواجبات",
    questions: "الأسئلة",
    drafts: "المسودات",
    high: "عالية",
    medium: "متوسطة",
    low: "منخفضة",
    complete: "تحديد كمكتملة",
    restore: "استعادة المهمة",
    view: "عرض التفاصيل",
    noTasks: "أنجزت جميع مهامك.",
    noTasksDescription:
      "لا توجد مهام معلقة في هذا التصنيف.",
    completedTasks: "المهام المكتملة",
    reset: "إعادة تعيين التجربة",
    demo: "مهام تجريبية",
    taskTypes: {
      assignments: "مراجعة واجب",
      questions: "سؤال طالب",
      drafts: "مسودة دورة",
    },
  },
};

// ==========================================
// DEMO TASKS
// ==========================================

const DEMO_TASKS = [
  {
    id: "task-001",
    type: "assignments",
    priority: "high",
    title: {
      en: "Review React component assignments",
      ar: "مراجعة واجبات مكونات React",
    },
    description: {
      en: "8 student submissions awaiting feedback",
      ar: "٨ تسليمات من الطلاب تنتظر المراجعة",
    },
    target: "assignments",
  },
  {
    id: "task-002",
    type: "questions",
    priority: "high",
    title: {
      en: "Respond to student questions",
      ar: "الرد على أسئلة الطلاب",
    },
    description: {
      en: "5 unanswered questions in course discussions",
      ar: "٥ أسئلة دون إجابة في مناقشات الدورات",
    },
    target: "discussions",
  },
  {
    id: "task-003",
    type: "drafts",
    priority: "medium",
    title: {
      en: "Complete Node.js course draft",
      ar: "إكمال مسودة دورة Node.js",
    },
    description: {
      en: "3 lessons remaining before submission",
      ar: "تبقّت ٣ دروس قبل إرسال الدورة للمراجعة",
    },
    target: "courses",
  },
  {
    id: "task-004",
    type: "drafts",
    priority: "low",
    title: {
      en: "Update the React course introduction",
      ar: "تحديث مقدمة دورة React",
    },
    description: {
      en: "Refresh the welcome lesson and course resources",
      ar: "تحديث درس الترحيب والموارد التعليمية",
    },
    target: "courses",
  },
];

// ==========================================
// CONFIGURATION
// ==========================================

const PRIORITY_ORDER = {
  high: 0,
  medium: 1,
  low: 2,
};

const TYPE_ICONS = {
  assignments: ClipboardCheck,
  questions: HelpCircle,
  drafts: BookOpen,
};

const FILTERS = [
  "all",
  "assignments",
  "questions",
  "drafts",
];

// ==========================================
// UTILITIES
// ==========================================

function getLocalizedText(value, language) {
  if (typeof value === "string") return value;

  return value?.[language] || value?.en || "";
}

function formatNumber(value, language) {
  return new Intl.NumberFormat(
    language === "ar" ? "ar-SA" : "en-US"
  ).format(value);
}

// ==========================================
// SUMMARY CARD
// ==========================================

function TaskSummary({
  Icon,
  label,
  value,
  tone = "default",
}) {
  return (
    <article className="instructor-task-summary">
      <div
        className={`instructor-task-summary__icon is-${tone}`}
      >
        <Icon size={18} strokeWidth={1.7} />
      </div>

      <strong>{value}</strong>
      <span>{label}</span>
    </article>
  );
}

// ==========================================
// TASK ROW
// ==========================================

function TaskRow({
  task,
  language,
  t,
  completed,
  onToggle,
  enableLinks,
}) {
  const Icon = TYPE_ICONS[task.type] || Clock3;

  const title = getLocalizedText(task.title, language);
  const description = getLocalizedText(
    task.description,
    language
  );

  const target = `/${language}/instructor/${
    task.target || "courses"
  }`;

  return (
    <article
      className={`instructor-task-row ${
        completed ? "is-completed" : ""
      }`}
    >
      <button
        type="button"
        className="instructor-task-row__checkbox"
        aria-label={
          completed
            ? `${t.restore}: ${title}`
            : `${t.complete}: ${title}`
        }
        aria-pressed={completed}
        onClick={() => onToggle(task.id)}
      >
        {completed && <Check size={14} strokeWidth={2.5} />}
      </button>

      <div className="instructor-task-row__icon">
        <Icon size={17} strokeWidth={1.7} />
      </div>

      <div className="instructor-task-row__content">
        <div className="instructor-task-row__heading">
          <h4>{title}</h4>

          <span
            className={`instructor-task-row__priority is-${task.priority}`}
          >
            {t[task.priority] || t.medium}
          </span>
        </div>

        <p>{description}</p>

        {enableLinks && (
          <Link
            to={target}
            className="instructor-task-row__link"
          >
            {t.view}
            <ArrowUpRight size={13} />
          </Link>
        )}
      </div>
    </article>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function InstructorTasks({
  language = "en",
  tasks = DEMO_TASKS,
  loading = false,
  enableLinks = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const [filter, setFilter] = useState("all");
  const [completedIds, setCompletedIds] = useState([]);

  const safeTasks = Array.isArray(tasks) ? tasks : [];

  const completedSet = useMemo(
    () => new Set(completedIds),
    [completedIds]
  );

  const toggleTask = (taskId) => {
    setCompletedIds((current) =>
      current.includes(taskId)
        ? current.filter((id) => id !== taskId)
        : [...current, taskId]
    );
  };

  const openTasks = useMemo(
    () =>
      safeTasks.filter(
        (task) => !completedSet.has(task.id)
      ),
    [safeTasks, completedSet]
  );

  const completedTasks = useMemo(
    () =>
      safeTasks.filter((task) =>
        completedSet.has(task.id)
      ),
    [safeTasks, completedSet]
  );

  const filteredTasks = useMemo(
    () =>
      openTasks
        .filter(
          (task) =>
            filter === "all" || task.type === filter
        )
        .sort(
          (a, b) =>
            (PRIORITY_ORDER[a.priority] ?? 3) -
            (PRIORITY_ORDER[b.priority] ?? 3)
        ),
    [openTasks, filter]
  );

  const highPriorityCount = openTasks.filter(
    (task) => task.priority === "high"
  ).length;

  if (loading) {
    return (
      <section
        className="instructor-tasks"
        aria-busy="true"
        aria-label={t.title}
      >
        <div className="instructor-tasks__skeleton" />
        <div className="instructor-tasks__skeleton instructor-tasks__skeleton--large" />
      </section>
    );
  }

  return (
    <section
      className="instructor-tasks"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      aria-labelledby="instructor-tasks-heading"
    >
      {/* ==================================
          SECTION HEADER
      ================================== */}

      <div className="instructor-tasks__heading">
        <div className="instructor-tasks__heading-copy">
          <span className="instructor-tasks__eyebrow">
            {t.eyebrow}
          </span>

          <h2
            id="instructor-tasks-heading"
            className="instructor-tasks__title"
          >
            {t.title}
          </h2>

          <p className="instructor-tasks__description">
            {t.description}
          </p>
        </div>

        <div className="instructor-tasks__open-counter">
          <strong>
            {formatNumber(openTasks.length, locale)}
          </strong>

          <span>{t.openTasks}</span>
        </div>
      </div>

      {/* ==================================
          SUMMARY
      ================================== */}

      <div className="instructor-tasks__summary">
        <TaskSummary
          Icon={AlertCircle}
          label={t.highPriority}
          value={formatNumber(
            highPriorityCount,
            locale
          )}
          tone="warning"
        />

        <TaskSummary
          Icon={Clock3}
          label={t.inProgress}
          value={formatNumber(
            openTasks.length,
            locale
          )}
        />

        <TaskSummary
          Icon={CheckCircle2}
          label={t.completed}
          value={formatNumber(
            completedTasks.length,
            locale
          )}
          tone="success"
        />
      </div>

      {/* ==================================
          ACTION QUEUE
      ================================== */}

      <div className="instructor-tasks__panel">
        <div className="instructor-tasks__panel-heading">
          <div>
            <h3>{t.actionQueue}</h3>
            <p>{t.queueDescription}</p>
          </div>

          <span className="instructor-tasks__demo">
            {t.demo}
          </span>
        </div>

        {/* FILTERS */}

        <div
          className="instructor-tasks__filters"
          role="group"
          aria-label={t.actionQueue}
        >
          {FILTERS.map((item) => (
            <button
              key={item}
              type="button"
              className={
                filter === item ? "is-active" : ""
              }
              aria-pressed={filter === item}
              onClick={() => setFilter(item)}
            >
              {t[item]}
            </button>
          ))}
        </div>

        {/* TASK LIST */}

        <div className="instructor-tasks__list">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                language={locale}
                t={t}
                completed={false}
                onToggle={toggleTask}
                enableLinks={enableLinks}
              />
            ))
          ) : (
            <div className="instructor-tasks__empty">
              <CheckCircle2
                size={27}
                strokeWidth={1.5}
              />

              <h4>{t.noTasks}</h4>
              <p>{t.noTasksDescription}</p>
            </div>
          )}
        </div>

        {/* COMPLETED TASKS */}

        {completedTasks.length > 0 && (
          <div className="instructor-tasks__completed">
            <div className="instructor-tasks__completed-heading">
              <h4>
                {t.completedTasks}
                {" · "}
                {formatNumber(
                  completedTasks.length,
                  locale
                )}
              </h4>

              <button
                type="button"
                onClick={() => setCompletedIds([])}
              >
                <RotateCcw size={13} />
                {t.reset}
              </button>
            </div>

            {completedTasks.map((task) => (
              <TaskRow
                key={task.id}
                task={task}
                language={locale}
                t={t}
                completed
                onToggle={toggleTask}
                enableLinks={false}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

export default InstructorTasks;
