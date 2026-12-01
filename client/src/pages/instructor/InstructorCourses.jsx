
import {
  useMemo,
  useState,
} from "react";

import {
  useLocation,
  useOutletContext,
} from "react-router-dom";

// ==========================================
// P15.02 — COURSE MANAGEMENT COMPONENTS
// ==========================================

// P15.02.01 — Course Management Header
import CourseManagementHeader from "../../components/instructor/courses/CourseManagementHeader";

// P15.02.02 — Course Statistics
import CourseStatistics from "../../components/instructor/courses/CourseStatistics";

// P15.02.03 — Instructor Course Library
import InstructorCourseLibrary, {
  DEMO_INSTRUCTOR_COURSES,
} from "../../components/instructor/courses/InstructorCourseLibrary";

// P15.02.04 — Course Search & Filters
import CourseSearchFilters from "../../components/instructor/courses/CourseSearchFilters";

// P15.02.06 — Course Creation Studio
import CourseCreationStudio from "../../components/instructor/courses/CourseCreationStudio";

// ==========================================
// LOCALE ROUTING
// ==========================================

import {
  getLocaleFromPath,
} from "../../utils/localeRouting";

// ==========================================
// TEMPORARY COURSE DATA
//
// Replace with authenticated instructor
// API data during backend integration.
// ==========================================

const INITIAL_COURSES = DEMO_INSTRUCTOR_COURSES;

// ==========================================
// COURSE STATISTICS HELPER
//
// Archived courses are excluded.
// Enrollment totals represent published
// courses in the active library.
// ==========================================

function getCourseStatistics(courses) {
  const statistics = {
    published: 0,
    drafts: 0,
    pending: 0,
    enrollments: 0,
  };

  for (const course of courses) {
    switch (course.status) {
      case "published":
        statistics.published += 1;

        if (
          Number.isFinite(course.students) &&
          course.students > 0
        ) {
          statistics.enrollments += Math.floor(
            course.students
          );
        }

        break;

      case "draft":
        statistics.drafts += 1;
        break;

      case "pending":
        statistics.pending += 1;
        break;

      default:
        break;
    }
  }

  return statistics;
}

// ==========================================
// NORMALIZE SEARCH TEXT
// ==========================================

function normalizeSearch(value) {
  return String(value ?? "")
    .normalize("NFKC")
    .toLocaleLowerCase()
    .trim();
}

// ==========================================
// ALLOWED COURSE STATUS TRANSITIONS
//
// Instructor permissions only.
//
// Draft     -> Pending / Archived
// Pending   -> Draft / Archived
// Published -> Draft / Archived
// Archived  -> Draft
//
// Admin approval is required for:
// Pending -> Published
// ==========================================

const ALLOWED_TRANSITIONS = {
  draft: ["pending", "archived"],
  pending: ["draft", "archived"],
  published: ["draft", "archived"],
  archived: ["draft"],
};

// ==========================================
// COURSE CREATION HELPERS
// ==========================================

function createCourseId() {
  return crypto.randomUUID();
}

function getCourseLevelArabic(level) {
  const levels = {
    Beginner: "مبتدئ",
    Intermediate: "متوسط",
    Advanced: "متقدم",
  };

  return levels[level] || level;
}

function calculateCourseProgress(course) {
  const checks = [
    Boolean(course.title?.trim()),
    Boolean(course.description?.trim()),
    Boolean(course.category?.trim()),
    Boolean(course.coverUrl?.trim()),
    Array.isArray(course.curriculum) &&
      course.curriculum.length > 0 &&
      course.curriculum.some(
        (section) =>
          section.title?.trim() &&
          section.lessons?.some(
            (lesson) => lesson.title?.trim()
          )
      ),
  ];

  const completed = checks.filter(Boolean).length;

  return Math.round(
    (completed / checks.length) * 100
  );
}

// ==========================================
// INSTRUCTOR COURSE MANAGEMENT PAGE
// ==========================================

function InstructorCourses() {
  const { pathname } = useLocation();

  const outletContext = useOutletContext() || {};

  // ==========================================
  // LANGUAGE DETECTION
  //
  // Supports:
  // /en/instructor/courses
  // /ar/instructor/courses
  // ==========================================

  const language =
    getLocaleFromPath(pathname) ||
    outletContext.language ||
    "en";

  const locale = language === "ar" ? "ar" : "en";

  // ==========================================
  // P15.02.05 — MUTABLE COURSE STATE
  //
  // Actions update this state immediately.
  // Changes are temporary until backend
  // persistence is implemented.
  // ==========================================

  const [courses, setCourses] = useState(() =>
    INITIAL_COURSES.map((course) => ({
      ...course,
    }))
  );

  // ==========================================
  // P15.02.04 — FILTER STATE
  // ==========================================

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("default");

  // ==========================================
  // P15.02.06 — COURSE CREATION STATE
  // ==========================================

  const [creationOpen, setCreationOpen] =
    useState(false);

  // ==========================================
  // ACTIVE COURSES
  //
  // Archived courses are not included in
  // active course library statistics.
  // ==========================================

  const activeCourses = useMemo(
    () =>
      courses.filter(
        (course) => course.status !== "archived"
      ),
    [courses]
  );

  // ==========================================
  // ARCHIVED COURSES
  // ==========================================

  const archivedCourses = useMemo(
    () =>
      courses.filter(
        (course) => course.status === "archived"
      ),
    [courses]
  );

  // ==========================================
  // COURSE STATISTICS
  //
  // Always derived from active courses,
  // not from search/filter results.
  // ==========================================

  const statistics = useMemo(
    () => getCourseStatistics(activeCourses),
    [activeCourses]
  );

  const totalCourses = activeCourses.length;

  // ==========================================
  // PUBLISHING STATUS COUNTS
  // ==========================================

  const statusCounts = useMemo(
    () => ({
      all: totalCourses,
      published: statistics.published,
      draft: statistics.drafts,
      pending: statistics.pending,
      archived: archivedCourses.length,
    }),
    [
      totalCourses,
      statistics,
      archivedCourses,
    ]
  );

  // ==========================================
  // CATEGORY OPTIONS
  //
  // Generated dynamically from all courses.
  // Supports English and Arabic labels.
  // ==========================================

  const categories = useMemo(() => {
    const unique = new Map();

    for (const course of courses) {
      if (!course.category) continue;

      if (!unique.has(course.category)) {
        unique.set(course.category, {
          value: course.category,
          label:
            locale === "ar"
              ? course.categoryAr ||
                course.category
              : course.category,
        });
      }
    }

    return Array.from(unique.values()).sort(
      (a, b) =>
        a.label.localeCompare(
          b.label,
          locale === "ar" ? "ar" : "en"
        )
    );
  }, [courses, locale]);

  // ==========================================
  // P15.02.05 — UPDATE COURSE DETAILS
  //
  // Allows metadata updates.
  // Prevents modifying:
  // - Course ID
  // - Publishing status
  // - Enrollment count
  // - Course rating
  //
  // Archived courses cannot be edited.
  // ==========================================

  const updateCourse = (courseId, updates) => {
    const allowedFields = [
      "title",
      "titleAr",
      "category",
      "categoryAr",
      "level",
      "levelAr",
    ];

    const safeUpdates = {};

    for (const field of allowedFields) {
      if (
        Object.prototype.hasOwnProperty.call(
          updates,
          field
        )
      ) {
        safeUpdates[field] = updates[field];
      }
    }

    setCourses((previous) =>
      previous.map((course) => {
        if (
          course.id !== courseId ||
          course.status === "archived"
        ) {
          return course;
        }

        return {
          ...course,
          ...safeUpdates,
        };
      })
    );
  };

  // ==========================================
  // P15.02.05 — DUPLICATE COURSE
  //
  // Creates a new independent draft.
  //
  // Rules:
  // - New unique ID
  // - New slug
  // - Draft publishing status
  // - Zero enrollments
  // - No rating
  // - Reset course readiness
  //
  // Archived courses cannot be duplicated.
  // ==========================================

  const duplicateCourse = (courseId) => {
    const newId = createCourseId();

    setCourses((previous) => {
      const original = previous.find(
        (course) => course.id === courseId
      );

      if (
        !original ||
        original.status === "archived"
      ) {
        return previous;
      }

      const duplicate = {
        ...original,

        id: newId,

        slug: `${
          original.slug || "course"
        }-copy-${newId.slice(0, 8)}`,

        title: `${original.title} (Copy)`,

        titleAr: `${
          original.titleAr || original.title
        } (نسخة)`,

        status: "draft",

        students: 0,

        rating: null,

        progress: 0,

        // Duplicate curriculum independently.
        curriculum: Array.isArray(
          original.curriculum
        )
          ? structuredClone(
              original.curriculum
            )
          : [],
      };

      return [duplicate, ...previous];
    });

    // Show the newly created draft.
    setSearch("");
    setStatus("draft");
    setCategory("all");
    setSort("default");
  };

  // ==========================================
  // P15.02.05 — CHANGE COURSE STATUS
  //
  // Enforces allowed instructor transitions.
  //
  // Admin approval is not implemented here.
  // ==========================================

  const changeCourseStatus = (
    courseId,
    nextStatus
  ) => {
    setCourses((previous) =>
      previous.map((course) => {
        if (course.id !== courseId) {
          return course;
        }

        const allowed =
          ALLOWED_TRANSITIONS[course.status] ||
          [];

        if (!allowed.includes(nextStatus)) {
          return course;
        }

        return {
          ...course,
          status: nextStatus,
        };
      })
    );
  };

  // ==========================================
  // P15.02.06 — CREATE NEW COURSE
  //
  // Receives the completed studio form.
  //
  // Supports:
  // - Save as draft
  // - Submit for admin review
  // - Curriculum
  // - Media
  // - Pricing
  // - Enrollment configuration
  // ==========================================

  const createCourse = (formData) => {
    const id = createCourseId();

    const {
      status: requestedStatus,
      ...courseData
    } = formData;

    const newCourse = {
      ...courseData,

      id,

      slug: `course-${id.slice(0, 8)}`,

      levelAr: getCourseLevelArabic(
        courseData.level
      ),

      status:
        requestedStatus === "pending"
          ? "pending"
          : "draft",

      students: 0,

      rating: null,

      artwork: "systems",

      createdAt: new Date().toISOString(),

      progress: calculateCourseProgress(
        courseData
      ),
    };

    setCourses((previous) => [
      newCourse,
      ...previous,
    ]);

    // Reset filters to display the new course.
    setSearch("");
    setStatus(newCourse.status);
    setCategory("all");
    setSort("default");

    // Close the creation studio.
    setCreationOpen(false);
  };

  // ==========================================
  // P15.02.04 — FILTER & SORT COURSES
  //
  // Supports:
  // - Search
  // - Publishing status
  // - Category
  // - Sorting
  // - Archived course visibility
  // ==========================================

  const filteredCourses = useMemo(() => {
    const query = normalizeSearch(search);

    // ======================================
    // SELECT COURSE COLLECTION
    // ======================================

    const source =
      status === "archived"
        ? archivedCourses
        : activeCourses;

    // ======================================
    // APPLY SEARCH & FILTERS
    // ======================================

    const results = source.filter((course) => {
      const searchableText = normalizeSearch(
        [
          course.title,
          course.titleAr,
          course.category,
          course.categoryAr,
        ].join(" ")
      );

      const matchesSearch =
        query === "" ||
        searchableText.includes(query);

      const matchesStatus =
        status === "all" ||
        course.status === status;

      const matchesCategory =
        category === "all" ||
        course.category === category;

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      );
    });

    // ======================================
    // LOCALE-AWARE SORTING
    // ======================================

    const collator = new Intl.Collator(
      locale === "ar" ? "ar" : "en",
      {
        sensitivity: "base",
        numeric: true,
      }
    );

    const getTitle = (course) =>
      locale === "ar"
        ? course.titleAr ||
          course.title ||
          ""
        : course.title || "";

    switch (sort) {
      case "title-asc":
        results.sort((a, b) =>
          collator.compare(
            getTitle(a),
            getTitle(b)
          )
        );
        break;

      case "title-desc":
        results.sort((a, b) =>
          collator.compare(
            getTitle(b),
            getTitle(a)
          )
        );
        break;

      case "most-enrolled":
        results.sort(
          (a, b) =>
            (b.students || 0) -
            (a.students || 0)
        );
        break;

      case "least-enrolled":
        results.sort(
          (a, b) =>
            (a.students || 0) -
            (b.students || 0)
        );
        break;

      default:
        // Preserve original course order.
        break;
    }

    return results;
  }, [
    activeCourses,
    archivedCourses,
    search,
    status,
    category,
    sort,
    locale,
  ]);

  // ==========================================
  // RESET ALL FILTERS
  // ==========================================

  const resetFilters = () => {
    setSearch("");
    setStatus("all");
    setCategory("all");
    setSort("default");
  };

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <main
      className="instructor-courses-page"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "32px",
        minWidth: 0,
        width: "100%",
      }}
    >
      {/* ==================================
          P15.02.01 — COURSE MANAGEMENT HEADER

          Features:
          - Localized page heading
          - Course workspace description
          - Total active course count
          - Instructor workspace status
          - Create Course CTA
          - English / Arabic support

          P15.02.06 enables the creation CTA.
      ================================== */}

      <CourseManagementHeader
        language={locale}
        courseCount={totalCourses}
        canCreateCourse={true}
        onCreateCourse={() =>
          setCreationOpen(true)
        }
      />

      {/* ==================================
          P15.02.02 — COURSE STATISTICS

          Features:
          - Published courses
          - Draft courses
          - Pending review courses
          - Total published enrollments
          - Course publishing distribution
          - Responsive statistics cards
          - English / Arabic support

          Statistics update automatically
          when courses are created or changed.
      ================================== */}

      <CourseStatistics
        language={locale}
        statistics={statistics}
        loading={false}
      />

      {/* ==================================
          P15.02.04 — COURSE SEARCH & FILTERS

          Features:
          - Live course search
          - English / Arabic search
          - Publishing status filters
          - Archived courses filter
          - Category selection
          - Locale-aware sorting
          - Enrollment sorting
          - Live result counts
          - Reset all filters

          Filters respond to course creation
          and course management actions.
      ================================== */}

      <CourseSearchFilters
        language={locale}
        search={search}
        onSearchChange={setSearch}
        status={status}
        onStatusChange={setStatus}
        category={category}
        onCategoryChange={setCategory}
        sort={sort}
        onSortChange={setSort}
        categories={categories}
        counts={statusCounts}
        resultCount={filteredCourses.length}
        totalCount={
          status === "archived"
            ? archivedCourses.length
            : totalCourses
        }
        onReset={resetFilters}
      />

      {/* ==================================
          P15.02.03 — INSTRUCTOR COURSE LIBRARY
          P15.02.05 — INSTRUCTOR COURSE ACTIONS

          Features:
          - Course cards and artwork
          - Course publishing status
          - Enrollment metrics
          - Course ratings
          - Draft readiness
          - Preview course
          - Edit course details
          - Duplicate course
          - Archive course
          - Restore archived course
          - Submit draft for review
          - Withdraw review submission
          - Unpublish course
          - English / Arabic support

          Actions update shared course state.
      ================================== */}

      <InstructorCourseLibrary
        language={locale}
        courses={filteredCourses}
        loading={false}
        onUpdateCourse={updateCourse}
        onDuplicateCourse={duplicateCourse}
        onChangeCourseStatus={
          changeCourseStatus
        }
      />

      {/* ==================================
          P15.02.06 — COURSE CREATION STUDIO

          Features:
          - Five-step course creation
          - Course information
          - Curriculum builder
          - Media configuration
          - Pricing and enrollment
          - Review and validation
          - Save draft
          - Submit for admin review
          - English / Arabic support

          Newly created courses appear in
          the library and update statistics.
      ================================== */}

      {creationOpen && (
        <CourseCreationStudio
          language={locale}
          onClose={() =>
            setCreationOpen(false)
          }
          onSaveCourse={createCourse}
        />
      )}

     
    </main>
  );
}

export default InstructorCourses;
