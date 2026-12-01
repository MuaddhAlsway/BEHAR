
import { useEffect, useRef, useState } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

// ==========================================
// INSTRUCTOR COMPONENTS
// ==========================================

import InstructorSidebar from "../components/instructor/layout/InstructorSidebar";
import InstructorTopbar from "../components/instructor/layout/InstructorTopbar";

// ==========================================
// STYLES
// ==========================================

import "../styles/instructor/instructor-layout.css";

// ==========================================
// LOCALIZATION
// ==========================================

const COPY = {
  en: {
    brand: "BEHAR",
    workspace: "Instructor Workspace",
    navigation: "Navigation",
    openNavigation: "Open instructor navigation",
    closeNavigation: "Close instructor navigation",
    footer: "BEHAR Learning Platform",
  },

  ar: {
    brand: "بحار",
    workspace: "مساحة عمل المدرب",
    navigation: "التنقل",
    openNavigation: "فتح قائمة تنقل المدرب",
    closeNavigation: "إغلاق قائمة تنقل المدرب",
    footer: "منصة بحار التعليمية",
  },
};

const MOBILE_BREAKPOINT = "(max-width: 1023px)";

// ==========================================
// INSTRUCTOR LAYOUT
// ==========================================

function InstructorLayout() {
  const location = useLocation();

  // ==========================================
  // LANGUAGE
  // ==========================================

  const language =
    location.pathname.split("/")[1] === "ar"
      ? "ar"
      : "en";

  const isArabic = language === "ar";
  const t = COPY[language];

  // ==========================================
  // SIDEBAR STATE
  // ==========================================

  const [isSidebarOpen, setIsSidebarOpen] =
    useState(false);

  const [isCollapsed, setIsCollapsed] =
    useState(false);

  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia(MOBILE_BREAKPOINT).matches
      : false
  );

  const menuToggleRef = useRef(null);
  const sidebarRef = useRef(null);

  // ==========================================
  // SIDEBAR ACTIONS
  // ==========================================

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  const openSidebar = () => {
    setIsSidebarOpen(true);
  };

  const toggleCollapse = () => {
    setIsCollapsed((previous) => !previous);
  };

  // ==========================================
  // RESPONSIVE BREAKPOINT
  // ==========================================

  useEffect(() => {
    const mediaQuery = window.matchMedia(
      MOBILE_BREAKPOINT
    );

    const handleBreakpointChange = () => {
      setIsMobile(mediaQuery.matches);

      if (!mediaQuery.matches) {
        setIsSidebarOpen(false);
      }
    };

    handleBreakpointChange();

    mediaQuery.addEventListener(
      "change",
      handleBreakpointChange
    );

    return () => {
      mediaQuery.removeEventListener(
        "change",
        handleBreakpointChange
      );
    };
  }, []);

  // ==========================================
  // CLOSE SIDEBAR ON ROUTE CHANGE
  // ==========================================

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  // ==========================================
  // MOBILE KEYBOARD ACCESSIBILITY
  // ESCAPE + FOCUS TRAP
  // ==========================================

  useEffect(() => {
    if (!isSidebarOpen || !isMobile) {
      return undefined;
    }

    const sidebar = sidebarRef.current;

    if (!sidebar) {
      return undefined;
    }

    const focusableSelector = [
      "a[href]",
      "button:not([disabled])",
      "input:not([disabled])",
      "select:not([disabled])",
      "textarea:not([disabled])",
      '[tabindex]:not([tabindex="-1"])',
    ].join(",");

    const getFocusableElements = () =>
      Array.from(
        sidebar.querySelectorAll(focusableSelector)
      ).filter(
        (element) =>
          element.getClientRects().length > 0
      );

    const focusableElements = getFocusableElements();

    focusableElements[0]?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeSidebar();
        menuToggleRef.current?.focus();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const elements = getFocusableElements();

      if (elements.length === 0) {
        event.preventDefault();
        return;
      }

      const firstElement = elements[0];
      const lastElement =
        elements[elements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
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
  }, [isSidebarOpen, isMobile]);

  // ==========================================
  // MOBILE BODY SCROLL LOCK
  // ==========================================

  useEffect(() => {
    if (!isSidebarOpen || !isMobile) {
      return undefined;
    }

    const previousOverflow =
      document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow =
        previousOverflow;
    };
  }, [isSidebarOpen, isMobile]);

  // ==========================================
  // COLLAPSED STATE
  // ==========================================

  const effectiveCollapsed =
    isMobile ? false : isCollapsed;

  // ==========================================
  // RENDER
  // ==========================================

  return (
    <div
      className="instructor-layout"
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      data-sidebar-open={isSidebarOpen}
      data-sidebar-collapsed={effectiveCollapsed}
    >
      {/* ==================================
          MOBILE HEADER
      ================================== */}

      <header className="instructor-layout__mobile-header">
        <div className="instructor-layout__mobile-brand">
          <span className="instructor-layout__brand-mark">
            B<span>.</span>
          </span>

          <div className="instructor-layout__brand-copy">
            <strong>{t.brand}</strong>
            <span>{t.workspace}</span>
          </div>
        </div>

        <button
          ref={menuToggleRef}
          type="button"
          className="instructor-layout__menu-toggle"
          onClick={openSidebar}
          aria-label={t.openNavigation}
          aria-controls="instructor-sidebar"
          aria-expanded={isSidebarOpen}
        >
          <Menu
            size={21}
            strokeWidth={1.8}
            aria-hidden="true"
          />
        </button>
      </header>

      {/* ==================================
          MOBILE BACKDROP
      ================================== */}

      {isSidebarOpen && isMobile && (
        <button
          type="button"
          className="instructor-layout__backdrop"
          onClick={() => {
            closeSidebar();
            menuToggleRef.current?.focus();
          }}
          aria-label={t.closeNavigation}
          tabIndex={-1}
        />
      )}

      {/* ==================================
          P15.00.02 — INSTRUCTOR SIDEBAR
      ================================== */}

      <aside
        ref={sidebarRef}
        id="instructor-sidebar"
        className={[
          "instructor-layout__sidebar",
          isSidebarOpen && isMobile
            ? "instructor-layout__sidebar--open"
            : "",
        ]
          .filter(Boolean)
          .join(" ")}
        aria-label={t.navigation}
        inert={isMobile && !isSidebarOpen}
      >
        {/* Mobile close button */}

        <div className="instructor-layout__sidebar-mobile-heading">
          <span>{t.navigation}</span>

          <button
            type="button"
            className="instructor-layout__close-button"
            onClick={() => {
              closeSidebar();
              menuToggleRef.current?.focus();
            }}
            aria-label={t.closeNavigation}
          >
            <X
              size={19}
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </button>
        </div>

        {/* Functional navigation */}

        <InstructorSidebar
          language={language}
          collapsed={effectiveCollapsed}
          onToggleCollapse={toggleCollapse}
          onNavigate={closeSidebar}
        />
      </aside>

      {/* ==================================
          MAIN WORKSPACE
      ================================== */}

      <div className="instructor-layout__workspace">
        {/* ==================================
            P15.00.03 — INSTRUCTOR TOPBAR
        ================================== */}

        <div className="instructor-layout__topbar">
          <InstructorTopbar
            language={language}
          />
        </div>

        {/* ==================================
            NESTED INSTRUCTOR ROUTES
        ================================== */}

        <main
          id="instructor-main-content"
          className="instructor-layout__main"
          tabIndex={-1}
        >
          <div className="instructor-layout__content">
            <Outlet
              context={{
                language,
                isArabic,
                isMobile,
                isSidebarOpen,
                isCollapsed: effectiveCollapsed,
                openSidebar,
                closeSidebar,
                toggleCollapse,
              }}
            />
          </div>
        </main>

        {/* ==================================
            WORKSPACE FOOTER
        ================================== */}

        <footer className="instructor-layout__footer">
          <span>{t.footer}</span>

          <span>
            © {new Date().getFullYear()} BEHAR
          </span>
        </footer>
      </div>
    </div>
  );
}

export default InstructorLayout;
