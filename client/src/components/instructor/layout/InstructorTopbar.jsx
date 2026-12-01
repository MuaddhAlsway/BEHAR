
import { useEffect, useRef, useState } from "react";
import {
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  Search,
  Bell,
  Languages,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Settings,
  LogOut,
  UserRound,
  BookOpen,
  Users,
  ClipboardCheck,
  ListChecks,
  MessagesSquare,
  ChartNoAxesCombined,
  Wallet,
  Star,
  LayoutDashboard,
  Plus,
  X,
  Check,
  CheckCheck,
  ArrowUpRight,
  ArrowUpLeft,
} from "lucide-react";

import "../../../styles/instructor/instructor-topbar.css";

// ==========================================
// ROUTE CONFIGURATION
// ==========================================

const PAGES = [
  {
    id: "overview",
    path: "",
    en: "Overview",
    ar: "نظرة عامة",
    icon: LayoutDashboard,
  },
  {
    id: "courses",
    path: "courses",
    en: "My Courses",
    ar: "دوراتي",
    icon: BookOpen,
  },
  {
    id: "students",
    path: "students",
    en: "Students",
    ar: "الطلاب",
    icon: Users,
  },
  {
    id: "assignments",
    path: "assignments",
    en: "Assignments",
    ar: "الواجبات",
    icon: ClipboardCheck,
  },
  {
    id: "assessments",
    path: "assessments",
    en: "Assessments",
    ar: "الاختبارات",
    icon: ListChecks,
  },
  {
    id: "discussions",
    path: "discussions",
    en: "Discussions",
    ar: "المناقشات",
    icon: MessagesSquare,
  },
  {
    id: "analytics",
    path: "analytics",
    en: "Analytics",
    ar: "التحليلات",
    icon: ChartNoAxesCombined,
  },
  {
    id: "earnings",
    path: "earnings",
    en: "Earnings",
    ar: "الأرباح",
    icon: Wallet,
  },
  {
    id: "reviews",
    path: "reviews",
    en: "Reviews",
    ar: "التقييمات",
    icon: Star,
  },
  {
    id: "notifications",
    path: "notifications",
    en: "Notifications",
    ar: "الإشعارات",
    icon: Bell,
  },
  {
    id: "settings",
    path: "settings",
    en: "Settings",
    ar: "الإعدادات",
    icon: Settings,
  },
];

const COPY = {
  en: {
    workspace: "Instructor Workspace",
    search: "Search workspace...",
    searchTitle: "Search workspace",
    searchHint: "Find a dashboard destination",
    noResults: "No matching pages found.",
    close: "Close",
    notifications: "Notifications",
    noNotifications: "You're all caught up.",
    markAllRead: "Mark all as read",
    language: "Language",
    profile: "Instructor Account",
    settings: "Account settings",
    logout: "Sign out",
    logoutUnavailable:
      "Sign out will be available after authentication is connected.",
    createCourse: "Create course",
    today: "Today",
    earlier: "Earlier",
    new: "New",
    courseBuilder: "Create Course",
    curriculum: "Curriculum",
    editCourse: "Edit Course",
    studentDetails: "Student Details",
    searchShortcut: "Ctrl K",
  },
  ar: {
    workspace: "مساحة عمل المدرب",
    search: "ابحث في مساحة العمل...",
    searchTitle: "البحث في مساحة العمل",
    searchHint: "ابحث عن صفحة داخل لوحة التحكم",
    noResults: "لم يتم العثور على نتائج.",
    close: "إغلاق",
    notifications: "الإشعارات",
    noNotifications: "لا توجد إشعارات جديدة.",
    markAllRead: "تحديد الكل كمقروء",
    language: "اللغة",
    profile: "حساب المدرب",
    settings: "إعدادات الحساب",
    logout: "تسجيل الخروج",
    logoutUnavailable:
      "سيتوفر تسجيل الخروج بعد ربط نظام المصادقة.",
    createCourse: "إنشاء دورة",
    today: "اليوم",
    earlier: "سابقًا",
    new: "جديد",
    courseBuilder: "إنشاء دورة",
    curriculum: "محتوى الدورة",
    editCourse: "تعديل الدورة",
    studentDetails: "تفاصيل الطالب",
    searchShortcut: "Ctrl K",
  },
};

// ==========================================
// FRONTEND-ONLY NOTIFICATIONS
// ==========================================

const INITIAL_NOTIFICATIONS = [
  {
    id: "notification-01",
    type: "student",
    en: {
      title: "New student enrollment",
      description: "A student enrolled in one of your courses.",
    },
    ar: {
      title: "تسجيل طالب جديد",
      description: "انضم طالب جديد إلى إحدى دوراتك.",
    },
    time: "10:24",
    read: false,
    path: "students",
  },
  {
    id: "notification-02",
    type: "assignment",
    en: {
      title: "Assignment submitted",
      description: "A new assignment is ready for review.",
    },
    ar: {
      title: "تم تسليم واجب",
      description: "يوجد واجب جديد جاهز للمراجعة.",
    },
    time: "09:15",
    read: false,
    path: "assignments",
  },
  {
    id: "notification-03",
    type: "review",
    en: {
      title: "New course review",
      description: "A learner shared feedback on your course.",
    },
    ar: {
      title: "تقييم جديد للدورة",
      description: "شارك أحد المتعلمين تقييمًا لدورتك.",
    },
    time: "Yesterday",
    read: true,
    path: "reviews",
  },
];

// ==========================================
// ROUTE HELPERS
// ==========================================

function getInstructorBase(language) {
  return `/${language}/instructor`;
}

function getPageDetails(pathname, language) {
  const base = getInstructorBase(language);

  const relativePath = pathname
    .replace(base, "")
    .replace(/^\/+/, "");

  const segments = relativePath
    .split("/")
    .filter(Boolean);

  if (segments.length === 0) {
    return PAGES[0];
  }

  if (
    segments[0] === "courses" &&
    segments[1] === "new"
  ) {
    return {
      en: COPY.en.courseBuilder,
      ar: COPY.ar.courseBuilder,
      parent: "courses",
    };
  }

  if (
    segments[0] === "courses" &&
    segments[2] === "curriculum"
  ) {
    return {
      en: COPY.en.curriculum,
      ar: COPY.ar.curriculum,
      parent: "courses",
    };
  }

  if (
    segments[0] === "courses" &&
    segments[2] === "edit"
  ) {
    return {
      en: COPY.en.editCourse,
      ar: COPY.ar.editCourse,
      parent: "courses",
    };
  }

  if (
    segments[0] === "students" &&
    segments.length > 1
  ) {
    return {
      en: COPY.en.studentDetails,
      ar: COPY.ar.studentDetails,
      parent: "students",
    };
  }

  return (
    PAGES.find((page) => page.path === segments[0]) ||
    PAGES[0]
  );
}

// ==========================================
// COMPONENT
// ==========================================

function InstructorTopbar({
  language = "en",
  instructor = null,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const isArabic = locale === "ar";
  const t = COPY[locale];

  const location = useLocation();
  const navigate = useNavigate();

  const base = getInstructorBase(locale);

  const [activePanel, setActivePanel] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifications, setNotifications] = useState(
    INITIAL_NOTIFICATIONS
  );
  const [avatarError, setAvatarError] = useState(false);

  const rootRef = useRef(null);
  const searchInputRef = useRef(null);

  const page = getPageDetails(
    location.pathname,
    locale
  );

  const parentPage = page.parent
    ? PAGES.find((item) => item.id === page.parent)
    : null;

  const unreadCount = notifications.filter(
    (item) => !item.read
  ).length;

  const instructorName =
    instructor?.name || t.profile;

  const instructorAvatar = instructor?.avatar;

  const initials = instructorName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();

  const filteredPages = PAGES.filter((item) => {
    const query = searchQuery.trim().toLowerCase();

    return (
      item.en.toLowerCase().includes(query) ||
      item.ar.includes(query)
    );
  });

  const navigateTo = (path) => {
    navigate(path ? `${base}/${path}` : base);
    setActivePanel(null);
    setSearchQuery("");
  };

  const togglePanel = (panel) => {
    setActivePanel((previous) =>
      previous === panel ? null : panel
    );
  };

  // ==========================================
  // CLOSE PANELS ON ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    setActivePanel(null);
    setSearchQuery("");
  }, [location.pathname]);

  // ==========================================
  // KEYBOARD SHORTCUTS
  // ==========================================

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (
        (event.ctrlKey || event.metaKey) &&
        event.key.toLowerCase() === "k"
      ) {
        event.preventDefault();
        setActivePanel("search");
        return;
      }

      if (event.key === "Escape") {
        setActivePanel(null);
      }
    };

    document.addEventListener(
      "keydown",
      handleKeyDown
    );

    return () => {
      document.removeEventListener(
        "keydown",
        handleKeyDown
      );
    };
  }, []);

  // ==========================================
  // OUTSIDE CLICK
  // ==========================================

  useEffect(() => {
    if (!activePanel) return undefined;

    const handleOutsideClick = (event) => {
      if (
        rootRef.current &&
        !rootRef.current.contains(event.target)
      ) {
        setActivePanel(null);
      }
    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    return () => {
      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );
    };
  }, [activePanel]);

  // ==========================================
  // FOCUS SEARCH INPUT
  // ==========================================

  useEffect(() => {
    if (activePanel === "search") {
      searchInputRef.current?.focus();
    }
  }, [activePanel]);

  // ==========================================
  // LANGUAGE SWITCH
  // ==========================================

  const switchLanguage = (nextLanguage) => {
    const currentBase = getInstructorBase(locale);

    const relativePath = location.pathname
      .slice(currentBase.length);

    navigate(
      `${getInstructorBase(nextLanguage)}${relativePath}` +
        location.search +
        location.hash
    );

    setActivePanel(null);
  };

  // ==========================================
  // NOTIFICATIONS
  // ==========================================

  const markNotificationRead = (id) => {
    setNotifications((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, read: true }
          : item
      )
    );
  };

  const markAllRead = () => {
    setNotifications((previous) =>
      previous.map((item) => ({
        ...item,
        read: true,
      }))
    );
  };

  const handleNotificationClick = (notification) => {
    markNotificationRead(notification.id);
    navigateTo(notification.path);
  };

  const NextArrow = isArabic
    ? ChevronLeft
    : ChevronRight;

  const ExternalArrow = isArabic
    ? ArrowUpLeft
    : ArrowUpRight;

  return (
    <div
      ref={rootRef}
      className="instructor-topbar"
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
    >
      {/* ==================================
          PAGE IDENTITY
      ================================== */}

      <div className="instructor-topbar__identity">
        <div className="instructor-topbar__breadcrumbs">
          <span>{t.workspace}</span>

          <NextArrow
            size={12}
            aria-hidden="true"
          />

          {parentPage && (
            <>
              <button
                type="button"
                onClick={() =>
                  navigateTo(parentPage.path)
                }
              >
                {parentPage[locale]}
              </button>

              <NextArrow
                size={12}
                aria-hidden="true"
              />
            </>
          )}

          <span
            className="instructor-topbar__breadcrumb-current"
            aria-current="page"
          >
            {page[locale]}
          </span>
        </div>

        <h2 className="instructor-topbar__page-title">
          {page[locale]}
        </h2>
      </div>

      {/* ==================================
          TOPBAR ACTIONS
      ================================== */}

      <div className="instructor-topbar__actions">
        {/* SEARCH */}

        <div className="instructor-topbar__action-wrapper">
          <button
            type="button"
            className="instructor-topbar__search-trigger"
            onClick={() => togglePanel("search")}
            aria-label={t.searchTitle}
            aria-expanded={activePanel === "search"}
          >
            <Search
              size={17}
              strokeWidth={1.8}
            />

            <span>{t.search}</span>

            <kbd>⌘ K</kbd>
          </button>
        </div>

        {/* LANGUAGE */}

        <div className="instructor-topbar__action-wrapper">
          <button
            type="button"
            className="instructor-topbar__icon-button"
            onClick={() => togglePanel("language")}
            aria-label={t.language}
            aria-expanded={activePanel === "language"}
          >
            <Languages
              size={19}
              strokeWidth={1.7}
            />
          </button>

          {activePanel === "language" && (
            <div className="instructor-topbar__popover instructor-topbar__popover--small">
              <span className="instructor-topbar__popover-title">
                {t.language}
              </span>

              <button
                type="button"
                className="instructor-topbar__language-option"
                onClick={() => switchLanguage("en")}
              >
                <span>English</span>
                {locale === "en" && <Check size={15} />}
              </button>

              <button
                type="button"
                className="instructor-topbar__language-option"
                onClick={() => switchLanguage("ar")}
              >
                <span>العربية</span>
                {locale === "ar" && <Check size={15} />}
              </button>
            </div>
          )}
        </div>

        {/* NOTIFICATIONS */}

        <div className="instructor-topbar__action-wrapper">
          <button
            type="button"
            className="instructor-topbar__icon-button"
            onClick={() => togglePanel("notifications")}
            aria-label={t.notifications}
            aria-expanded={activePanel === "notifications"}
          >
            <Bell
              size={19}
              strokeWidth={1.7}
            />

            {unreadCount > 0 && (
              <span className="instructor-topbar__notification-dot" />
            )}
          </button>

          {activePanel === "notifications" && (
            <div className="instructor-topbar__popover instructor-topbar__popover--notifications">
              <div className="instructor-topbar__popover-header">
                <div>
                  <strong>{t.notifications}</strong>
                  {unreadCount > 0 && (
                    <small>
                      {unreadCount} {t.new}
                    </small>
                  )}
                </div>

                <button
                  type="button"
                  onClick={markAllRead}
                  aria-label={t.markAllRead}
                >
                  <CheckCheck size={17} />
                </button>
              </div>

              <div className="instructor-topbar__notification-list">
                {notifications.length === 0 ? (
                  <p>{t.noNotifications}</p>
                ) : (
                  notifications.map((notification) => (
                    <button
                      key={notification.id}
                      type="button"
                      className={[
                        "instructor-topbar__notification",
                        !notification.read
                          ? "instructor-topbar__notification--unread"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                      onClick={() =>
                        handleNotificationClick(notification)
                      }
                    >
                      <span className="instructor-topbar__notification-icon">
                        {notification.type === "student" ? (
                          <Users size={17} />
                        ) : notification.type === "assignment" ? (
                          <ClipboardCheck size={17} />
                        ) : (
                          <Star size={17} />
                        )}
                      </span>

                      <span className="instructor-topbar__notification-content">
                        <strong>
                          {notification[locale].title}
                        </strong>
                        <small>
                          {notification[locale].description}
                        </small>
                        <em>{notification.time}</em>
                      </span>

                      {!notification.read && (
                        <span className="instructor-topbar__unread-indicator" />
                      )}
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* PROFILE */}

        <div className="instructor-topbar__action-wrapper">
          <button
            type="button"
            className="instructor-topbar__profile-trigger"
            onClick={() => togglePanel("profile")}
            aria-label={t.profile}
            aria-expanded={activePanel === "profile"}
          >
            <span className="instructor-topbar__avatar">
              {instructorAvatar && !avatarError ? (
                <img
                  src={instructorAvatar}
                  alt=""
                  onError={() => setAvatarError(true)}
                />
              ) : (
                initials || <UserRound size={17} />
              )}
            </span>

            <ChevronDown
              size={14}
              strokeWidth={1.7}
            />
          </button>

          {activePanel === "profile" && (
            <div className="instructor-topbar__popover instructor-topbar__popover--profile">
              <div className="instructor-topbar__profile-heading">
                <strong>{instructorName}</strong>
                <small>{t.workspace}</small>
              </div>

              <button
                type="button"
                onClick={() => navigateTo("settings")}
              >
                <Settings size={16} />
                <span>{t.settings}</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  window.alert(t.logoutUnavailable);
                  setActivePanel(null);
                }}
              >
                <LogOut size={16} />
                <span>{t.logout}</span>
              </button>
            </div>
          )}
        </div>

        {/* CREATE COURSE */}

        <button
          type="button"
          className="instructor-topbar__create-button"
          onClick={() => navigateTo("courses/new")}
        >
          <Plus size={16} strokeWidth={1.8} />
          <span>{t.createCourse}</span>
          <ExternalArrow
            size={14}
            strokeWidth={1.7}
          />
        </button>
      </div>

      {/* ==================================
          SEARCH PANEL
      ================================== */}

      {activePanel === "search" && (
        <div className="instructor-topbar__search-overlay">
          <div className="instructor-topbar__search-panel">
            <div className="instructor-topbar__search-input-wrap">
              <Search size={19} />

              <input
                ref={searchInputRef}
                type="search"
                value={searchQuery}
                onChange={(event) =>
                  setSearchQuery(event.target.value)
                }
                placeholder={t.search}
                aria-label={t.searchTitle}
              />

              <button
                type="button"
                onClick={() => setActivePanel(null)}
                aria-label={t.close}
              >
                <X size={17} />
              </button>
            </div>

            <div className="instructor-topbar__search-results">
              <span className="instructor-topbar__search-hint">
                {t.searchHint}
              </span>

              {filteredPages.length === 0 ? (
                <p className="instructor-topbar__no-results">
                  {t.noResults}
                </p>
              ) : (
                filteredPages.map((item) => {
                  const Icon = item.icon;

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() =>
                        navigateTo(item.path)
                      }
                    >
                      <Icon
                        size={17}
                        strokeWidth={1.7}
                      />

                      <span>{item[locale]}</span>

                      <NextArrow
                        size={14}
                        strokeWidth={1.7}
                      />
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorTopbar;
