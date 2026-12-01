
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";

import {
  Activity,
  ArrowUpRight,
  Bell,
  CheckCircle2,
  ChevronDown,
  FileCheck2,
  Inbox,
  Star,
  UserPlus,
} from "lucide-react";

import "../../../styles/instructor/recent-activity.css";

// ==========================================
// TRANSLATIONS
// ==========================================

const COPY = {
  en: {
    eyebrow: "ACTIVITY MONITOR / 05",
    title: "What's happening lately.",
    description:
      "Stay connected to everything happening across your courses.",
    timeline: "Activity timeline",
    timelineDescription:
      "Recent events from your instructor workspace.",
    all: "All activity",
    enrollment: "Enrollments",
    assignment: "Assignments",
    review: "Reviews",
    notification: "Updates",
    loadMore: "Load more activity",
    showing: "Showing",
    of: "of",
    events: "events",
    view: "View details",
    empty: "No activity to show.",
    emptyDescription:
      "New events will appear here as students interact with your courses.",
    noMatches: "No events in this category.",
    justNow: "Just now",
    minute: "min ago",
    hour: "hr ago",
    day: "days ago",
    yesterday: "Yesterday",
    demo: "Demo activity",
    types: {
      enrollment: "New student enrolled",
      assignment: "Assignment submitted",
      review: "New course review",
      notification: "Course update",
    },
    actions: {
      enrollment: "View students",
      assignment: "View assignments",
      review: "View reviews",
      notification: "View courses",
    },
  },

  ar: {
    eyebrow: "مراقبة النشاط / ٠٥",
    title: "آخر المستجدات.",
    description:
      "تابع كل ما يحدث في دوراتك التعليمية من مكان واحد.",
    timeline: "سجل الأنشطة",
    timelineDescription:
      "أحدث الأحداث في مساحة عمل المدرب.",
    all: "جميع الأنشطة",
    enrollment: "التسجيلات",
    assignment: "الواجبات",
    review: "التقييمات",
    notification: "التحديثات",
    loadMore: "عرض المزيد من الأنشطة",
    showing: "عرض",
    of: "من",
    events: "أنشطة",
    view: "عرض التفاصيل",
    empty: "لا توجد أنشطة حاليًا.",
    emptyDescription:
      "ستظهر الأنشطة الجديدة عندما يتفاعل الطلاب مع دوراتك.",
    noMatches: "لا توجد أنشطة في هذا التصنيف.",
    justNow: "الآن",
    minute: "دقيقة مضت",
    hour: "ساعة مضت",
    day: "أيام مضت",
    yesterday: "أمس",
    demo: "أنشطة تجريبية",
    types: {
      enrollment: "تسجيل طالب جديد",
      assignment: "تسليم واجب",
      review: "تقييم جديد للدورة",
      notification: "تحديث للدورة",
    },
    actions: {
      enrollment: "عرض الطلاب",
      assignment: "عرض الواجبات",
      review: "عرض التقييمات",
      notification: "عرض الدورات",
    },
  },
};

// ==========================================
// DEMO ACTIVITY DATA
//
// Replace with backend events in production.
// Dates are generated relative to page load.
// ==========================================

const now = Date.now();

const minutesAgo = (minutes) =>
  new Date(now - minutes * 60 * 1000).toISOString();

const DEMO_ACTIVITIES = [
  {
    id: "activity-001",
    type: "enrollment",
    actor: "Sarah Ahmed",
    description: {
      en: "Joined Modern React Development",
      ar: "انضمت إلى دورة تطوير تطبيقات React الحديثة",
    },
    createdAt: minutesAgo(5),
    target: "students",
  },
  {
    id: "activity-002",
    type: "assignment",
    actor: "Mohammed Ali",
    description: {
      en: "Submitted React Components Project",
      ar: "سلّم مشروع مكونات React",
    },
    createdAt: minutesAgo(24),
    target: "assignments",
  },
  {
    id: "activity-003",
    type: "review",
    actor: "Nora Hassan",
    description: {
      en: "Rated Digital Product Design 5 stars",
      ar: "قيّمت دورة تصميم المنتجات الرقمية بخمس نجوم",
    },
    createdAt: minutesAgo(120),
    target: "reviews",
  },
  {
    id: "activity-004",
    type: "notification",
    actor: null,
    description: {
      en: "Your Node.js Architecture course update was approved",
      ar: "تمت الموافقة على تحديث دورة هندسة تطبيقات Node.js",
    },
    createdAt: minutesAgo(1440),
    target: "courses",
  },
  {
    id: "activity-005",
    type: "enrollment",
    actor: "Yousef Khalid",
    description: {
      en: "Joined Node.js Architecture",
      ar: "انضم إلى دورة هندسة تطبيقات Node.js",
    },
    createdAt: minutesAgo(1800),
    target: "students",
  },
  {
    id: "activity-006",
    type: "assignment",
    actor: "Lina Omar",
    description: {
      en: "Submitted UI Design Foundations assignment",
      ar: "سلّمت واجب أساسيات تصميم واجهات المستخدم",
    },
    createdAt: minutesAgo(2880),
    target: "assignments",
  },
  {
    id: "activity-007",
    type: "review",
    actor: "Ahmed Saleh",
    description: {
      en: "Left a 4-star review on Modern React Development",
      ar: "أضاف تقييمًا بأربع نجوم لدورة تطوير React",
    },
    createdAt: minutesAgo(4320),
    target: "reviews",
  },
  {
    id: "activity-008",
    type: "notification",
    actor: null,
    description: {
      en: "Your course materials were successfully published",
      ar: "تم نشر المواد التعليمية الخاصة بدورتك بنجاح",
    },
    createdAt: minutesAgo(5760),
    target: "courses",
  },
];

// ==========================================
// EVENT CONFIGURATION
// ==========================================

const EVENT_CONFIG = {
  enrollment: {
    Icon: UserPlus,
    className: "enrollment",
  },
  assignment: {
    Icon: FileCheck2,
    className: "assignment",
  },
  review: {
    Icon: Star,
    className: "review",
  },
  notification: {
    Icon: Bell,
    className: "notification",
  },
};

const FILTERS = [
  "all",
  "enrollment",
  "assignment",
  "review",
  "notification",
];

const PAGE_SIZE = 5;

// ==========================================
// UTILITIES
// ==========================================

function formatRelativeTime(date, language, t) {
  const timestamp = new Date(date).getTime();

  if (!Number.isFinite(timestamp)) {
    return "";
  }

  const diff = Math.max(
    0,
    Math.floor((Date.now() - timestamp) / 60000)
  );

  const number = (value) =>
    new Intl.NumberFormat(
      language === "ar" ? "ar-SA" : "en-US"
    ).format(value);

  if (diff < 1) return t.justNow;
  if (diff < 60) {
    return `${number(diff)} ${t.minute}`;
  }

  const hours = Math.floor(diff / 60);

  if (hours < 24) {
    return `${number(hours)} ${t.hour}`;
  }

  if (hours < 48) return t.yesterday;

  return `${number(Math.floor(hours / 24))} ${t.day}`;
}

function getDescription(event, language) {
  if (typeof event.description === "string") {
    return event.description;
  }

  return (
    event.description?.[language] ||
    event.description?.en ||
    ""
  );
}

// ==========================================
// ACTIVITY ITEM
// ==========================================

function ActivityItem({
  event,
  language,
  t,
  basePath,
  enableLinks,
}) {
  const config =
    EVENT_CONFIG[event.type] ||
    EVENT_CONFIG.notification;

  const Icon = config.Icon;

  const destination = `${basePath}/${
    event.target || "notifications"
  }`;

  const description = getDescription(event, language);

  return (
    <article className="instructor-activity-item">
      <div
        className={`instructor-activity-item__icon is-${config.className}`}
      >
        <Icon
          size={18}
          strokeWidth={1.7}
          aria-hidden="true"
        />
      </div>

      <div className="instructor-activity-item__content">
        <div className="instructor-activity-item__top">
          <h4>
            {t.types[event.type] || t.notification}
          </h4>

          <time
            dateTime={event.createdAt}
            className="instructor-activity-item__time"
          >
            {formatRelativeTime(
              event.createdAt,
              language,
              t
            )}
          </time>
        </div>

        <p className="instructor-activity-item__description">
          {event.actor && (
            <strong>{event.actor} </strong>
          )}

          {description}
        </p>

        {enableLinks && (
          <Link
            to={destination}
            className="instructor-activity-item__link"
          >
            {t.actions[event.type] || t.view}

            <ArrowUpRight
              size={13}
              aria-hidden="true"
            />
          </Link>
        )}
      </div>
    </article>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function RecentActivity({
  language = "en",
  activities = DEMO_ACTIVITIES,
  loading = false,
  enableLinks = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const [filter, setFilter] = useState("all");
  const [visibleCount, setVisibleCount] =
    useState(PAGE_SIZE);

  const safeActivities = Array.isArray(activities)
    ? activities
    : [];

  const basePath = `/${locale}/instructor`;

  // ==========================================
  // FILTER AND SORT
  // ==========================================

  const filteredActivities = useMemo(() => {
    return [...safeActivities]
      .filter(
        (event) =>
          filter === "all" || event.type === filter
      )
      .sort(
        (a, b) =>
          new Date(b.createdAt).getTime() -
          new Date(a.createdAt).getTime()
      );
  }, [safeActivities, filter]);

  const visibleActivities = filteredActivities.slice(
    0,
    visibleCount
  );

  const hasMore =
    visibleCount < filteredActivities.length;

  const changeFilter = (nextFilter) => {
    setFilter(nextFilter);
    setVisibleCount(PAGE_SIZE);
  };

  if (loading) {
    return (
      <section
        className="instructor-recent-activity"
        aria-busy="true"
        aria-label={t.title}
      >
        <div className="instructor-recent-activity__skeleton instructor-recent-activity__skeleton--heading" />

        <div className="instructor-recent-activity__skeleton instructor-recent-activity__skeleton--list" />
      </section>
    );
  }

  return (
    <section
      className="instructor-recent-activity"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      aria-labelledby="instructor-recent-activity-heading"
    >
      {/* ==================================
          SECTION HEADER
      ================================== */}

      <div className="instructor-recent-activity__heading">
        <div className="instructor-recent-activity__heading-copy">
          <span className="instructor-recent-activity__eyebrow">
            {t.eyebrow}
          </span>

          <h2
            id="instructor-recent-activity-heading"
            className="instructor-recent-activity__title"
          >
            {t.title}
          </h2>

          <p className="instructor-recent-activity__description">
            {t.description}
          </p>
        </div>

        <div className="instructor-recent-activity__heading-icon">
          <Activity
            size={19}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </div>
      </div>

      {/* ==================================
          ACTIVITY FEED
      ================================== */}

      <div className="instructor-recent-activity__panel">
        <div className="instructor-recent-activity__panel-heading">
          <div>
            <h3>{t.timeline}</h3>
            <p>{t.timelineDescription}</p>
          </div>

          <span className="instructor-recent-activity__demo">
            {t.demo}
          </span>
        </div>

        {/* FILTER TABS */}

        <div
          className="instructor-recent-activity__filters"
          role="group"
          aria-label={t.timeline}
        >
          {FILTERS.map((item) => {
            const label =
              item === "all" ? t.all : t[item];

            return (
              <button
                key={item}
                type="button"
                className={
                  filter === item ? "is-active" : ""
                }
                onClick={() => changeFilter(item)}
                aria-pressed={filter === item}
              >
                {label}
              </button>
            );
          })}
        </div>

        {/* ACTIVITY LIST */}

        <div className="instructor-recent-activity__list">
          {visibleActivities.length > 0 ? (
            visibleActivities.map((event) => (
              <ActivityItem
                key={event.id}
                event={event}
                language={locale}
                t={t}
                basePath={basePath}
                enableLinks={enableLinks}
              />
            ))
          ) : (
            <div className="instructor-recent-activity__empty">
              <Inbox
                size={27}
                strokeWidth={1.5}
                aria-hidden="true"
              />

              <h4>
                {safeActivities.length
                  ? t.noMatches
                  : t.empty}
              </h4>

              {!safeActivities.length && (
                <p>{t.emptyDescription}</p>
              )}
            </div>
          )}
        </div>

        {/* FOOTER */}

        {filteredActivities.length > 0 && (
          <div className="instructor-recent-activity__footer">
            <span>
              {t.showing}{" "}
              {Math.min(
                visibleCount,
                filteredActivities.length
              )}{" "}
              {t.of} {filteredActivities.length}{" "}
              {t.events}
            </span>

            {hasMore && (
              <button
                type="button"
                className="instructor-recent-activity__load-more"
                onClick={() =>
                  setVisibleCount(
                    (current) => current + PAGE_SIZE
                  )
                }
              >
                {t.loadMore}

                <ChevronDown
                  size={15}
                  aria-hidden="true"
                />
              </button>
            )}
          </div>
        )}
      </div>
    </section>
  );
}

export default RecentActivity;
