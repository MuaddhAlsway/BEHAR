
import {
  useLocation,
  useOutletContext,
} from "react-router-dom";

// ==========================================
// INSTRUCTOR OVERVIEW COMPONENTS
// ==========================================

// P15.01.01 — Overview Header
import OverviewHeader from "../../components/instructor/overview/OverviewHeader";

// P15.01.02 — Overview Stats
import OverviewStats from "../../components/instructor/overview/OverviewStats";

// P15.01.03 — Revenue Analytics
import RevenueAnalytics from "../../components/instructor/overview/RevenueAnalytics";

// P15.01.04 — Course Performance
import CoursePerformance from "../../components/instructor/overview/CoursePerformance";

// P15.01.05 — Recent Activity
import RecentActivity from "../../components/instructor/overview/RecentActivity";

// P15.01.06 — Instructor Tasks
import InstructorTasks from "../../components/instructor/overview/InstructorTasks";

// ==========================================
// LOCALE ROUTING
// ==========================================

import {
  getLocaleFromPath,
} from "../../utils/localeRouting";

// ==========================================
// STYLES
// ==========================================

import "../../styles/instructor/instructor-overview.css";

// ==========================================
// TEMPORARY INSTRUCTOR DATA
//
// Replace with authenticated instructor
// profile data when backend is integrated.
// ==========================================

const DEMO_INSTRUCTOR = {
  id: "instructor-001",
  name: "Omar Khalid",
  status: "active",
};

// ==========================================
// INSTRUCTOR OVERVIEW PAGE
// ==========================================

function InstructorOverview() {
  const { pathname } = useLocation();

  const outletContext = useOutletContext() || {};

  // ==========================================
  // LANGUAGE DETECTION
  //
  // Supports:
  // /en/instructor
  // /ar/instructor
  // ==========================================

  const language =
    getLocaleFromPath(pathname) ||
    outletContext.language ||
    "en";

  const locale = language === "ar" ? "ar" : "en";

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div
      className="instructor-overview"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
    >
      {/* ==================================
          P15.01.01 — OVERVIEW HEADER

          Features:
          - Instructor greeting
          - Instructor identity
          - Localized date
          - Account status
          - Create course CTA
          - View courses CTA
      ================================== */}

      <OverviewHeader
        language={locale}
        instructor={DEMO_INSTRUCTOR}
      />

      {/* ==================================
          P15.01.02 — OVERVIEW STATS

          Features:
          - Total students
          - Published courses
          - Total revenue
          - Average rating
          - Performance trends
          - Reporting period selector
      ================================== */}

      <OverviewStats
        language={locale}
        currency="USD"
      />

      {/* ==================================
          P15.01.03 — REVENUE ANALYTICS

          Features:
          - Revenue chart
          - Enrollment trends
          - 7 / 30 / 90-day selector
          - Financial growth
          - Top earning course
          - Revenue breakdown
      ================================== */}

      <RevenueAnalytics
        language={locale}
        currency="USD"
      />

      {/* ==================================
          P15.01.04 — COURSE PERFORMANCE

          Features:
          - Total enrollments
          - Average completion rate
          - Average engagement
          - Course leaderboard
          - Course search
          - Performance sorting
          - Completion progress bars
          - Course ratings
          - Instructor insights
      ================================== */}

      <CoursePerformance
        language={locale}
      />

      {/* ==================================
          P15.01.05 — RECENT ACTIVITY

          Features:
          - Recent student enrollments
          - Assignment submissions
          - New course reviews
          - Course update notifications
          - Activity timeline
          - Activity category filtering
          - Load more pagination
          - Localized relative timestamps
          - Empty and loading states

          Navigation remains disabled until
          instructor destination routes
          are implemented.
      ================================== */}

      <RecentActivity
        language={locale}
        enableLinks={false}
      />

      {/* ==================================
          P15.01.06 — INSTRUCTOR TASKS

          Features:
          - Pending assignment reviews
          - Unanswered student questions
          - Draft course management
          - High / medium / low priorities
          - Task category filtering
          - Mark tasks as completed
          - Restore completed tasks
          - Task summary statistics
          - English and Arabic support
          - Responsive layout

          Task completion currently uses
          local React state only.

          Navigation remains disabled until
          instructor destination routes
          are implemented.
      ================================== */}

      <InstructorTasks
        language={locale}
        enableLinks={false}
      />
    </div>
  );
}

export default InstructorOverview;
