
import { useState } from "react";
import {
  NavLink,
  useLocation,
  useNavigate,
} from "react-router-dom";

import {
  LayoutDashboard,
  BookOpen,
  Users,
  ClipboardCheck,
  ListChecks,
  MessagesSquare,
  ChartNoAxesCombined,
  Wallet,
  Star,
  Bell,
  Settings,
  PanelLeftClose,
  PanelLeftOpen,
  ChevronRight,
  ChevronLeft,
  ArrowUpRight,
  ArrowUpLeft,
  GraduationCap,
  UserRound,
  Plus,
  House,
} from "lucide-react";

import "../../../styles/instructor/instructor-sidebar.css";

// ==========================================
// NAVIGATION CONFIGURATION
// ==========================================

const NAVIGATION = [
  {
    id: "workspace",
    title: {
      en: "WORKSPACE",
      ar: "مساحة العمل",
    },
    items: [
      {
        id: "overview",
        label: {
          en: "Overview",
          ar: "نظرة عامة",
        },
        icon: LayoutDashboard,
        path: "",
        end: true,
      },
      {
        id: "courses",
        label: {
          en: "My Courses",
          ar: "دوراتي",
        },
        icon: BookOpen,
        path: "courses",
      },
      {
        id: "students",
        label: {
          en: "Students",
          ar: "الطلاب",
        },
        icon: Users,
        path: "students",
      },
      {
        id: "assignments",
        label: {
          en: "Assignments",
          ar: "الواجبات",
        },
        icon: ClipboardCheck,
        path: "assignments",
      },
      {
        id: "assessments",
        label: {
          en: "Assessments",
          ar: "الاختبارات",
        },
        icon: ListChecks,
        path: "assessments",
      },
      {
        id: "discussions",
        label: {
          en: "Discussions",
          ar: "المناقشات",
        },
        icon: MessagesSquare,
        path: "discussions",
      },
    ],
  },
  {
    id: "insights",
    title: {
      en: "PERFORMANCE",
      ar: "الأداء",
    },
    items: [
      {
        id: "analytics",
        label: {
          en: "Analytics",
          ar: "التحليلات",
        },
        icon: ChartNoAxesCombined,
        path: "analytics",
      },
      {
        id: "earnings",
        label: {
          en: "Earnings",
          ar: "الأرباح",
        },
        icon: Wallet,
        path: "earnings",
      },
      {
        id: "reviews",
        label: {
          en: "Reviews",
          ar: "التقييمات",
        },
        icon: Star,
        path: "reviews",
      },
    ],
  },
  {
    id: "account",
    title: {
      en: "ACCOUNT",
      ar: "الحساب",
    },
    items: [
      {
        id: "notifications",
        label: {
          en: "Notifications",
          ar: "الإشعارات",
        },
        icon: Bell,
        path: "notifications",
      },
      {
        id: "settings",
        label: {
          en: "Settings",
          ar: "الإعدادات",
        },
        icon: Settings,
        path: "settings",
      },
    ],
  },
];

const COPY = {
  en: {
    brand: "BEHAR",
    workspace: "INSTRUCTOR WORKSPACE",
    collapse: "Collapse sidebar",
    expand: "Expand sidebar",
    createCourse: "Create a course",
    instructor: "Instructor",
    profile: "Manage your profile",
    visitWebsite: "Visit website",
    navigation: "Instructor navigation",
  },

  ar: {
    brand: "بحار",
    workspace: "مساحة عمل المدرب",
    collapse: "طي القائمة الجانبية",
    expand: "توسيع القائمة الجانبية",
    createCourse: "إنشاء دورة",
    instructor: "مدرب",
    profile: "إدارة ملفك الشخصي",
    visitWebsite: "زيارة الموقع",
    navigation: "قائمة تنقل المدرب",
  },
};

// ==========================================
// HELPERS
// ==========================================

function getInstructorBase(language) {
  return `/${language}/instructor`;
}

function getRoute(base, path) {
  return path ? `${base}/${path}` : base;
}

// ==========================================
// COMPONENT
// ==========================================

function InstructorSidebar({
  language = "en",
  collapsed = false,
  onToggleCollapse,
  onNavigate,
  instructor = null,
}) {
  const isArabic = language === "ar";
  const locale = isArabic ? "ar" : "en";

  const t = COPY[locale];
  const base = getInstructorBase(locale);

  const location = useLocation();
  const navigate = useNavigate();

  const [profileImageError, setProfileImageError] =
    useState(false);

  const instructorName =
    instructor?.name ||
    (isArabic ? "حساب المدرب" : "Instructor Account");

  const instructorRole =
    instructor?.role || t.instructor;

  const instructorAvatar = instructor?.avatar || null;

  const showAvatar =
    Boolean(instructorAvatar) && !profileImageError;

  const initials = instructorName
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0])
    .join("")
    .toUpperCase();

  const handleNavigation = () => {
    onNavigate?.();
  };

  const handleCreateCourse = () => {
    navigate(`${base}/courses/new`);
    handleNavigation();
  };

  const handleProfile = () => {
    navigate(`${base}/settings`);
    handleNavigation();
  };

  const handleVisitWebsite = () => {
    navigate(`/${locale}`);
    handleNavigation();
  };

  const NextArrow = isArabic ? ChevronLeft : ChevronRight;
  const ExternalArrow = isArabic ? ArrowUpLeft : ArrowUpRight;

  return (
    <div
      className={[
        "instructor-sidebar",
        collapsed
          ? "instructor-sidebar--collapsed"
          : "",
      ]
        .filter(Boolean)
        .join(" ")}
      dir={isArabic ? "rtl" : "ltr"}
      lang={locale}
    >
      {/* ==================================
          BRAND HEADER
      ================================== */}

      <div className="instructor-sidebar__brand">
        <NavLink
          to={base}
          className="instructor-sidebar__brand-link"
          onClick={handleNavigation}
          aria-label={`${t.brand} — ${t.workspace}`}
        >
          <span className="instructor-sidebar__brand-symbol">
            B<span>.</span>
          </span>

          {!collapsed && (
            <span className="instructor-sidebar__brand-info">
              <strong>{t.brand}</strong>
              <small>{t.workspace}</small>
            </span>
          )}
        </NavLink>

        <button
          type="button"
          className="instructor-sidebar__collapse-button"
          onClick={onToggleCollapse}
          aria-label={
            collapsed ? t.expand : t.collapse
          }
          title={collapsed ? t.expand : t.collapse}
        >
          {collapsed ? (
            <PanelLeftOpen
              size={17}
              strokeWidth={1.7}
            />
          ) : (
            <PanelLeftClose
              size={17}
              strokeWidth={1.7}
            />
          )}
        </button>
      </div>

      {/* ==================================
          CREATE COURSE CTA
      ================================== */}

      <div className="instructor-sidebar__create">
        <button
          type="button"
          className="instructor-sidebar__create-button"
          onClick={handleCreateCourse}
          title={collapsed ? t.createCourse : undefined}
          aria-label={t.createCourse}
        >
          <Plus
            size={18}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          {!collapsed && (
            <span>{t.createCourse}</span>
          )}

          {!collapsed && (
            <ExternalArrow
              size={15}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          )}
        </button>
      </div>

      {/* ==================================
          NAVIGATION GROUPS
      ================================== */}

      <nav
        className="instructor-sidebar__navigation"
        aria-label={t.navigation}
      >
        {NAVIGATION.map((group) => (
          <div
            className="instructor-sidebar__group"
            key={group.id}
          >
            {!collapsed ? (
              <span className="instructor-sidebar__group-title">
                {group.title[locale]}
              </span>
            ) : (
              <span
                className="instructor-sidebar__group-divider"
                aria-hidden="true"
              />
            )}

            <div className="instructor-sidebar__group-links">
              {group.items.map((item) => {
                const Icon = item.icon;
                const href = getRoute(base, item.path);

                const active =
                  item.end
                    ? location.pathname === href
                    : location.pathname === href ||
                      location.pathname.startsWith(`${href}/`);

                return (
                  <NavLink
                    key={item.id}
                    to={href}
                    end={item.end}
                    onClick={handleNavigation}
                    className={[
                      "instructor-sidebar__link",
                      active
                        ? "instructor-sidebar__link--active"
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                    aria-label={item.label[locale]}
                    title={
                      collapsed
                        ? item.label[locale]
                        : undefined
                    }
                    aria-current={
                      active ? "page" : undefined
                    }
                  >
                    <Icon
                      size={18}
                      strokeWidth={1.7}
                      aria-hidden="true"
                    />

                    {!collapsed && (
                      <>
                        <span className="instructor-sidebar__link-label">
                          {item.label[locale]}
                        </span>

                        {active && (
                          <NextArrow
                            className="instructor-sidebar__active-arrow"
                            size={14}
                            strokeWidth={1.8}
                            aria-hidden="true"
                          />
                        )}
                      </>
                    )}
                  </NavLink>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* ==================================
          BOTTOM AREA
      ================================== */}

      <div className="instructor-sidebar__bottom">
        <button
          type="button"
          className="instructor-sidebar__website"
          onClick={handleVisitWebsite}
          aria-label={t.visitWebsite}
          title={collapsed ? t.visitWebsite : undefined}
        >
          <House
            size={17}
            strokeWidth={1.7}
            aria-hidden="true"
          />

          {!collapsed && (
            <>
              <span>{t.visitWebsite}</span>
              <ExternalArrow
                size={14}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </>
          )}
        </button>

        <button
          type="button"
          className="instructor-sidebar__profile"
          onClick={handleProfile}
          title={collapsed ? t.profile : undefined}
          aria-label={`${instructorName} — ${t.profile}`}
        >
          <span className="instructor-sidebar__avatar">
            {showAvatar ? (
              <img
                src={instructorAvatar}
                alt=""
                onError={() =>
                  setProfileImageError(true)
                }
              />
            ) : initials ? (
              initials
            ) : (
              <UserRound
                size={18}
                aria-hidden="true"
              />
            )}
          </span>

          {!collapsed && (
            <>
              <span className="instructor-sidebar__profile-info">
                <strong>{instructorName}</strong>
                <small>{instructorRole}</small>
              </span>

              <NextArrow
                size={15}
                strokeWidth={1.7}
                aria-hidden="true"
              />
            </>
          )}
        </button>
      </div>
    </div>
  );
}

export default InstructorSidebar;
