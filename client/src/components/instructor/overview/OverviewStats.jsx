
import { useMemo, useState } from "react";

import {
  ArrowDownRight,
  ArrowUpRight,
  BookOpen,
  CalendarDays,
  Minus,
  Star,
  Users,
  Wallet,
} from "lucide-react";

import "../../../styles/instructor/overview-stats.css";

// ==========================================
// TRANSLATIONS
// ==========================================

const COPY = {
  en: {
    eyebrow: "PERFORMANCE / 02",
    title: "Your impact, in numbers.",
    description:
      "A snapshot of your teaching performance.",
    period: "Reporting period",
    periods: {
      "7d": "Last 7 days",
      "30d": "Last 30 days",
      "90d": "Last 90 days",
    },
    students: "Total students",
    courses: "Published courses",
    revenue: "Total revenue",
    rating: "Average rating",
    comparison: "vs. previous period",
    outOf: "out of 5.0",
    noChange: "No change",
  },
  ar: {
    eyebrow: "الأداء / ٠٢",
    title: "أثرك التعليمي بالأرقام.",
    description:
      "نظرة سريعة على أداء دوراتك ونمو مجتمعك التعليمي.",
    period: "الفترة الزمنية",
    periods: {
      "7d": "آخر ٧ أيام",
      "30d": "آخر ٣٠ يومًا",
      "90d": "آخر ٩٠ يومًا",
    },
    students: "إجمالي الطلاب",
    courses: "الدورات المنشورة",
    revenue: "إجمالي الإيرادات",
    rating: "متوسط التقييم",
    comparison: "مقارنة بالفترة السابقة",
    outOf: "من ٥٫٠",
    noChange: "دون تغيير",
  },
};

// ==========================================
// DEMO DATA
//
// Replace with API data later.
// These are sample period snapshots.
// ==========================================

const DEMO_STATS = {
  "7d": {
    students: { value: 620, change: 8.2, unit: "%" },
    courses: { value: 12, change: 0, unit: "count" },
    revenue: { value: 1960, change: 10.6, unit: "%" },
    rating: { value: 4.9, change: 0, unit: "points" },
  },

  "30d": {
    students: { value: 2480, change: 12.8, unit: "%" },
    courses: { value: 12, change: 2, unit: "count" },
    revenue: { value: 8540, change: 18.4, unit: "%" },
    rating: { value: 4.9, change: 0.2, unit: "points" },
  },

  "90d": {
    students: { value: 6840, change: 22.4, unit: "%" },
    courses: { value: 12, change: 4, unit: "count" },
    revenue: { value: 24600, change: 26.7, unit: "%" },
    rating: { value: 4.9, change: 0.1, unit: "points" },
  },
};

// ==========================================
// FORMATTING
// ==========================================

function formatNumber(value, language, options = {}) {
  return new Intl.NumberFormat(
    language === "ar" ? "ar-SA" : "en-US",
    options
  ).format(value);
}

function formatMoney(value, language, currency) {
  return new Intl.NumberFormat(
    language === "ar" ? "ar-SA" : "en-US",
    {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }
  ).format(value);
}

function formatChange(change, unit, language) {
  if (change === 0) return null;

  const sign = change > 0 ? "+" : "−";

  const formatted = formatNumber(
    Math.abs(change),
    language,
    {
      maximumFractionDigits: 1,
    }
  );

  return `${sign}${formatted}${unit === "%" ? "%" : ""}`;
}

// ==========================================
// STAT CARD
// ==========================================

function StatCard({
  label,
  value,
  change,
  unit,
  Icon,
  language,
  comparison,
  loading,
}) {
  const direction =
    change > 0 ? "positive" :
    change < 0 ? "negative" :
    "neutral";

  const TrendIcon =
    direction === "positive"
      ? ArrowUpRight
      : direction === "negative"
        ? ArrowDownRight
        : Minus;

  if (loading) {
    return (
      <article
        className="instructor-stat-card instructor-stat-card--loading"
        aria-busy="true"
        aria-label={label}
      >
        <div className="instructor-stat-card__top">
          <div className="instructor-stat-skeleton instructor-stat-skeleton--label" />
          <div className="instructor-stat-skeleton instructor-stat-skeleton--icon" />
        </div>

        <div className="instructor-stat-card__body">
          <div className="instructor-stat-skeleton instructor-stat-skeleton--value" />
          <div className="instructor-stat-skeleton instructor-stat-skeleton--trend" />
        </div>
      </article>
    );
  }

  return (
    <article className="instructor-stat-card">
      <div className="instructor-stat-card__top">
        <span className="instructor-stat-card__label">
          {label}
        </span>

        <span className="instructor-stat-card__icon">
          <Icon
            size={19}
            strokeWidth={1.7}
            aria-hidden="true"
          />
        </span>
      </div>

      <div className="instructor-stat-card__body">
        <strong className="instructor-stat-card__value">
          {value}
        </strong>

        <div className="instructor-stat-card__footer">
          <span
            className={`instructor-stat-card__trend instructor-stat-card__trend--${direction}`}
          >
            <TrendIcon
              size={14}
              strokeWidth={1.9}
              aria-hidden="true"
            />

            <span>
              {formatChange(change, unit, language) ||
                (language === "ar"
                  ? COPY.ar.noChange
                  : COPY.en.noChange)}
            </span>
          </span>

          <span className="instructor-stat-card__comparison">
            {comparison}
          </span>
        </div>
      </div>
    </article>
  );
}

// ==========================================
// OVERVIEW STATS
// ==========================================

function OverviewStats({
  language = "en",
  data = null,
  loading = false,
  currency = "USD",
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const [period, setPeriod] = useState("30d");

  const stats = useMemo(() => {
    return data?.[period] || DEMO_STATS[period];
  }, [data, period]);

  const cards = [
    {
      id: "students",
      label: t.students,
      Icon: Users,
      value: formatNumber(stats.students.value, locale),
      ...stats.students,
    },
    {
      id: "courses",
      label: t.courses,
      Icon: BookOpen,
      value: formatNumber(stats.courses.value, locale),
      ...stats.courses,
    },
    {
      id: "revenue",
      label: t.revenue,
      Icon: Wallet,
      value: formatMoney(stats.revenue.value, locale, currency),
      ...stats.revenue,
    },
    {
      id: "rating",
      label: t.rating,
      Icon: Star,
      value: formatNumber(stats.rating.value, locale, {
        minimumFractionDigits: 1,
        maximumFractionDigits: 1,
      }),
      ...stats.rating,
    },
  ];

  return (
    <section
      className="instructor-overview-stats"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      aria-labelledby="instructor-stats-heading"
    >
      {/* ==================================
          SECTION HEADER
      ================================== */}

      <div className="instructor-overview-stats__heading">
        <div className="instructor-overview-stats__heading-copy">
          <span className="instructor-overview-stats__eyebrow">
            {t.eyebrow}
          </span>

          <h2
            id="instructor-stats-heading"
            className="instructor-overview-stats__title"
          >
            {t.title}
          </h2>

          <p className="instructor-overview-stats__description">
            {t.description}
          </p>
        </div>

        {/* ==================================
            PERIOD SELECTOR
        ================================== */}

        <div className="instructor-overview-stats__filter">
          <CalendarDays
            size={16}
            strokeWidth={1.8}
            aria-hidden="true"
          />

          <select
            value={period}
            onChange={(event) => setPeriod(event.target.value)}
            aria-label={t.period}
          >
            {Object.entries(t.periods).map(([key, label]) => (
              <option key={key} value={key}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ==================================
          KPI CARDS
      ================================== */}

      <div className="instructor-overview__stats-grid">
        {cards.map((card) => (
          <StatCard
            key={card.id}
            label={card.label}
            value={card.value}
            change={card.change}
            unit={card.unit}
            Icon={card.Icon}
            language={locale}
            comparison={
              card.id === "rating"
                ? t.outOf
                : t.comparison
            }
            loading={loading}
          />
        ))}
      </div>
    </section>
  );
}

export default OverviewStats;
