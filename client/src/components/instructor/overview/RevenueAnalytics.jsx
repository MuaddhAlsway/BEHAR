
import { useId, useMemo, useState } from "react";

import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  BookOpen,
  ChevronDown,
  TrendingUp,
  Wallet,
} from "lucide-react";

import "../../../styles/instructor/revenue-analytics.css";

// ==========================================
// TRANSLATIONS
// ==========================================

const COPY = {
  en: {
    eyebrow: "FINANCIAL PERFORMANCE / 03",
    title: "Revenue intelligence.",
    description:
      "Understand the financial momentum behind your teaching.",
    revenue: "Revenue",
    enrollments: "Enrollments",
    totalRevenue: "Revenue in this period",
    totalEnrollments: "Enrollments in this period",
    comparison: "vs. previous period",
    period: "Reporting period",
    periods: {
      "7d": "Last 7 days",
      "30d": "Last 30 days",
      "90d": "Last 90 days",
    },
    breakdown: "Revenue by course",
    breakdownDescription:
      "Your highest-earning courses for this period.",
    topCourse: "Top earning course",
    growth: "Revenue growth",
    positive: "Positive momentum",
    negative: "Revenue declined",
    neutral: "Stable performance",
    ofRevenue: "of period revenue",
    noData: "No analytics available.",
    noDataDescription:
      "Revenue information will appear when data is available.",
    demo: "Demo analytics",
    chart: "Performance trend",
  },

  ar: {
    eyebrow: "الأداء المالي / ٠٣",
    title: "تحليلات الإيرادات.",
    description:
      "تعرّف على أداء دوراتك ونمو إيراداتك التعليمية.",
    revenue: "الإيرادات",
    enrollments: "التسجيلات",
    totalRevenue: "إيرادات هذه الفترة",
    totalEnrollments: "التسجيلات خلال هذه الفترة",
    comparison: "مقارنة بالفترة السابقة",
    period: "الفترة الزمنية",
    periods: {
      "7d": "آخر ٧ أيام",
      "30d": "آخر ٣٠ يومًا",
      "90d": "آخر ٩٠ يومًا",
    },
    breakdown: "الإيرادات حسب الدورة",
    breakdownDescription:
      "الدورات الأعلى تحقيقًا للإيرادات خلال هذه الفترة.",
    topCourse: "الدورة الأعلى إيرادًا",
    growth: "نمو الإيرادات",
    positive: "نمو إيجابي",
    negative: "انخفاض الإيرادات",
    neutral: "أداء مستقر",
    ofRevenue: "من إيرادات الفترة",
    noData: "لا تتوفر تحليلات حاليًا.",
    noDataDescription:
      "ستظهر معلومات الإيرادات عند توفر البيانات.",
    demo: "بيانات تجريبية",
    chart: "اتجاه الأداء",
  },
};

// ==========================================
// DEMO DATA
//
// Each period is an independent snapshot.
// Replace with instructor-scoped API results.
//
// Revenue is represented in USD.
// ==========================================

const DEMO_ANALYTICS = {
  "7d": {
    revenue: 1960,
    previousRevenue: 1772,
    enrollments: 62,
    previousEnrollments: 57,

    points: [
      { label: "Mon", revenue: 180, enrollments: 6 },
      { label: "Tue", revenue: 240, enrollments: 8 },
      { label: "Wed", revenue: 210, enrollments: 7 },
      { label: "Thu", revenue: 310, enrollments: 10 },
      { label: "Fri", revenue: 270, enrollments: 9 },
      { label: "Sat", revenue: 350, enrollments: 11 },
      { label: "Sun", revenue: 400, enrollments: 11 },
    ],

    courses: [
      {
        id: "react",
        title: "Modern React Development",
        revenue: 900,
      },
      {
        id: "design",
        title: "Digital Product Design",
        revenue: 650,
      },
      {
        id: "node",
        title: "Node.js Architecture",
        revenue: 410,
      },
    ],
  },

  "30d": {
    revenue: 8540,
    previousRevenue: 7213,
    enrollments: 284,
    previousEnrollments: 243,

    points: [
      { label: "W1", revenue: 1450, enrollments: 48 },
      { label: "W2", revenue: 1950, enrollments: 63 },
      { label: "W3", revenue: 2310, enrollments: 76 },
      { label: "W4", revenue: 2830, enrollments: 97 },
    ],

    courses: [
      {
        id: "react",
        title: "Modern React Development",
        revenue: 3840,
      },
      {
        id: "design",
        title: "Digital Product Design",
        revenue: 2720,
      },
      {
        id: "node",
        title: "Node.js Architecture",
        revenue: 1980,
      },
    ],
  },

  "90d": {
    revenue: 24600,
    previousRevenue: 19420,
    enrollments: 840,
    previousEnrollments: 691,

    points: [
      { label: "M1", revenue: 6900, enrollments: 225 },
      { label: "M2", revenue: 8100, enrollments: 274 },
      { label: "M3", revenue: 9600, enrollments: 341 },
    ],

    courses: [
      {
        id: "react",
        title: "Modern React Development",
        revenue: 10900,
      },
      {
        id: "design",
        title: "Digital Product Design",
        revenue: 7900,
      },
      {
        id: "node",
        title: "Node.js Architecture",
        revenue: 5800,
      },
    ],
  },
};

// ==========================================
// UTILITIES
// ==========================================

function numberFormat(value, language, options = {}) {
  return new Intl.NumberFormat(
    language === "ar" ? "ar-SA" : "en-US",
    options
  ).format(value);
}

function moneyFormat(value, language, currency) {
  return new Intl.NumberFormat(
    language === "ar" ? "ar-SA" : "en-US",
    {
      style: "currency",
      currency,
      maximumFractionDigits: 0,
    }
  ).format(value);
}

function calculateGrowth(current, previous) {
  if (!Number.isFinite(current) ||
      !Number.isFinite(previous)) {
    return 0;
  }

  if (previous === 0) {
    return current === 0 ? 0 : null;
  }

  return ((current - previous) / previous) * 100;
}

function growthLabel(value, language) {
  if (value === null) return "—";

  const sign = value > 0 ? "+" : value < 0 ? "−" : "";

  return (
    sign +
    numberFormat(Math.abs(value), language, {
      maximumFractionDigits: 1,
    }) +
    "%"
  );
}

// ==========================================
// SVG CHART
// ==========================================

function RevenueChart({
  points,
  metric,
  language,
  currency,
  label,
}) {
  const [activeIndex, setActiveIndex] = useState(null);

  const rawId = useId();
  const gradientId = `revenue-gradient-${rawId.replace(/:/g, "")}`;

  const width = 760;
  const height = 280;

  const pad = {
    top: 25,
    right: 22,
    bottom: 38,
    left: 24,
  };

  const plotWidth = width - pad.left - pad.right;
  const plotHeight = height - pad.top - pad.bottom;

  const values = points.map((item) =>
    Number(item[metric]) || 0
  );

  const maxValue = Math.max(1, ...values) * 1.15;

  const positions = points.map((item, index) => {
    const x =
      pad.left +
      (points.length === 1
        ? plotWidth / 2
        : (index / (points.length - 1)) * plotWidth);

    const y =
      pad.top +
      plotHeight -
      ((Number(item[metric]) || 0) / maxValue) *
        plotHeight;

    return { x, y, ...item };
  });

  const linePath = positions
    .map((point, index) =>
      `${index === 0 ? "M" : "L"} ${point.x} ${point.y}`
    )
    .join(" ");

  const areaPath =
    positions.length > 0
      ? `${linePath} L ${
          positions[positions.length - 1].x
        } ${pad.top + plotHeight} L ${
          positions[0].x
        } ${pad.top + plotHeight} Z`
      : "";

  const selected =
    activeIndex !== null
      ? positions[activeIndex]
      : null;

  const formatValue = (value) =>
    metric === "revenue"
      ? moneyFormat(value, language, currency)
      : numberFormat(value, language);

  if (!points.length) {
    return null;
  }

  return (
    <div className="instructor-revenue-chart">
      <div className="instructor-revenue-chart__canvas">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          role="img"
          aria-label={label}
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <linearGradient
              id={gradientId}
              x1="0"
              y1="0"
              x2="0"
              y2="1"
            >
              <stop
                offset="0%"
                stopColor="#83b88d"
                stopOpacity="0.25"
              />
              <stop
                offset="100%"
                stopColor="#83b88d"
                stopOpacity="0"
              />
            </linearGradient>
          </defs>

          {/* GRID LINES */}

          {[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
            const y =
              pad.top + plotHeight * ratio;

            return (
              <line
                key={ratio}
                x1={pad.left}
                y1={y}
                x2={width - pad.right}
                y2={y}
                stroke="#e8eee6"
                strokeWidth="1"
                strokeDasharray="3 5"
              />
            );
          })}

          {/* AREA */}

          <path
            d={areaPath}
            fill={`url(#${gradientId})`}
          />

          {/* LINE */}

          <path
            d={linePath}
            fill="none"
            stroke="#315e40"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* DATA POINTS */}

          {positions.map((point, index) => {
            const active = activeIndex === index;

            return (
              <g key={`${point.label}-${index}`}>
                <circle
                  cx={point.x}
                  cy={point.y}
                  r={active ? 7 : 4.5}
                  fill="#ffffff"
                  stroke="#315e40"
                  strokeWidth="2.5"
                />

                <text
                  x={point.x}
                  y={height - 10}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#89978b"
                >
                  {point.label}
                </text>
              </g>
            );
          })}

          {/* SELECTED POINT */}

          {selected && (
            <line
              x1={selected.x}
              y1={pad.top}
              x2={selected.x}
              y2={pad.top + plotHeight}
              stroke="#9db7a0"
              strokeDasharray="4 5"
            />
          )}
        </svg>

        {/* INTERACTIVE POINT CONTROLS */}

        <div className="instructor-revenue-chart__targets">
          {positions.map((point, index) => (
            <button
              key={`${point.label}-target`}
              type="button"
              className="instructor-revenue-chart__target"
              style={{
                left: `${(point.x / width) * 100}%`,
                top: `${(point.y / height) * 100}%`,
              }}
              onMouseEnter={() => setActiveIndex(index)}
              onMouseLeave={() => setActiveIndex(null)}
              onFocus={() => setActiveIndex(index)}
              onBlur={() => setActiveIndex(null)}
              onClick={() =>
                setActiveIndex(
                  activeIndex === index ? null : index
                )
              }
              aria-label={`${point.label}: ${formatValue(
                point[metric]
              )}`}
            />
          ))}
        </div>

        {/* TOOLTIP */}

        {selected && (
          <div
            className="instructor-revenue-chart__tooltip"
            style={{
              left: `${(selected.x / width) * 100}%`,
              top: `${(selected.y / height) * 100}%`,
            }}
          >
            <span>{selected.label}</span>
            <strong>{formatValue(selected[metric])}</strong>
          </div>
        )}
      </div>
    </div>
  );
}

// ==========================================
// MAIN COMPONENT
// ==========================================

function RevenueAnalytics({
  language = "en",
  currency = "USD",
  data = null,
  loading = false,
}) {
  const locale = language === "ar" ? "ar" : "en";
  const t = COPY[locale];

  const [period, setPeriod] = useState("30d");
  const [metric, setMetric] = useState("revenue");

  const analytics = useMemo(
    () => data?.[period] || DEMO_ANALYTICS[period],
    [data, period]
  );

  const revenueGrowth = calculateGrowth(
    analytics?.revenue,
    analytics?.previousRevenue
  );

  const enrollmentGrowth = calculateGrowth(
    analytics?.enrollments,
    analytics?.previousEnrollments
  );

  const selectedGrowth =
    metric === "revenue"
      ? revenueGrowth
      : enrollmentGrowth;

  const selectedValue =
    metric === "revenue"
      ? analytics?.revenue
      : analytics?.enrollments;

  const courses = [...(analytics?.courses || [])].sort(
    (a, b) => b.revenue - a.revenue
  );

  const topCourse = courses[0];

  const hasData =
    analytics &&
    Array.isArray(analytics.points) &&
    analytics.points.length > 0;

  if (loading) {
    return (
      <section
        className="instructor-revenue-analytics"
        aria-busy="true"
        aria-label={t.title}
      >
        <div className="instructor-revenue-analytics__loading">
          <div className="instructor-revenue-analytics__skeleton instructor-revenue-analytics__skeleton--heading" />
          <div className="instructor-revenue-analytics__skeleton instructor-revenue-analytics__skeleton--chart" />
        </div>
      </section>
    );
  }

  return (
    <section
      className="instructor-revenue-analytics"
      dir={locale === "ar" ? "rtl" : "ltr"}
      lang={locale}
      aria-labelledby="instructor-revenue-heading"
    >
      {/* SECTION HEADER */}

      <div className="instructor-revenue-analytics__heading">
        <div className="instructor-revenue-analytics__heading-copy">
          <span className="instructor-revenue-analytics__eyebrow">
            {t.eyebrow}
          </span>

          <h2
            id="instructor-revenue-heading"
            className="instructor-revenue-analytics__title"
          >
            {t.title}
          </h2>

          <p className="instructor-revenue-analytics__description">
            {t.description}
          </p>
        </div>

        <div className="instructor-revenue-analytics__period">
          <span>{t.period}</span>

          <div className="instructor-revenue-analytics__select-wrap">
            <select
              value={period}
              onChange={(event) =>
                setPeriod(event.target.value)
              }
              aria-label={t.period}
            >
              {Object.entries(t.periods).map(
                ([value, label]) => (
                  <option key={value} value={value}>
                    {label}
                  </option>
                )
              )}
            </select>

            <ChevronDown size={15} aria-hidden="true" />
          </div>
        </div>
      </div>

      {!hasData ? (
        <div className="instructor-revenue-analytics__empty">
          <BarChart3 size={27} strokeWidth={1.5} />

          <h3>{t.noData}</h3>
          <p>{t.noDataDescription}</p>
        </div>
      ) : (
        <>
          {/* MAIN REVENUE CHART */}

          <div className="instructor-revenue-analytics__chart-card">
            <div className="instructor-revenue-analytics__chart-top">
              <div className="instructor-revenue-analytics__summary">
                <span className="instructor-revenue-analytics__summary-label">
                  {metric === "revenue"
                    ? t.totalRevenue
                    : t.totalEnrollments}
                </span>

                <div className="instructor-revenue-analytics__summary-row">
                  <strong className="instructor-revenue-analytics__amount">
                    {metric === "revenue"
                      ? moneyFormat(
                          selectedValue,
                          locale,
                          currency
                        )
                      : numberFormat(
                          selectedValue,
                          locale
                        )}
                  </strong>

                  <span
                    className={`instructor-revenue-analytics__growth ${
                      selectedGrowth > 0
                        ? "is-positive"
                        : selectedGrowth < 0
                          ? "is-negative"
                          : "is-neutral"
                    }`}
                  >
                    {selectedGrowth < 0 ? (
                      <ArrowDownRight
                        size={14}
                        aria-hidden="true"
                      />
                    ) : (
                      <ArrowUpRight
                        size={14}
                        aria-hidden="true"
                      />
                    )}

                    {growthLabel(
                      selectedGrowth,
                      locale
                    )}
                  </span>
                </div>

                <span className="instructor-revenue-analytics__comparison">
                  {t.comparison}
                </span>
              </div>

              <div
                className="instructor-revenue-analytics__metric-switch"
                role="group"
                aria-label={t.chart}
              >
                <button
                  type="button"
                  className={
                    metric === "revenue" ? "is-active" : ""
                  }
                  onClick={() => setMetric("revenue")}
                  aria-pressed={metric === "revenue"}
                >
                  {t.revenue}
                </button>

                <button
                  type="button"
                  className={
                    metric === "enrollments"
                      ? "is-active"
                      : ""
                  }
                  onClick={() =>
                    setMetric("enrollments")
                  }
                  aria-pressed={metric === "enrollments"}
                >
                  {t.enrollments}
                </button>
              </div>
            </div>

            <RevenueChart
              key={`${period}-${metric}`}
              points={analytics.points}
              metric={metric}
              language={locale}
              currency={currency}
              label={`${t.chart}: ${
                metric === "revenue"
                  ? t.revenue
                  : t.enrollments
              }`}
            />
          </div>

          {/* SECONDARY ANALYTICS */}

          <div className="instructor-revenue-analytics__insights">
            {/* TOP COURSE */}

            <article className="instructor-revenue-analytics__top-course">
              <div className="instructor-revenue-analytics__insight-icon">
                <BookOpen size={18} strokeWidth={1.7} />
              </div>

              <span className="instructor-revenue-analytics__insight-eyebrow">
                {t.topCourse}
              </span>

              <h3>
                {topCourse?.title || "—"}
              </h3>

              <strong>
                {moneyFormat(
                  topCourse?.revenue || 0,
                  locale,
                  currency
                )}
              </strong>

              <p>
                {analytics.revenue > 0
                  ? numberFormat(
                      (topCourse.revenue /
                        analytics.revenue) *
                        100,
                      locale,
                      {
                        maximumFractionDigits: 1,
                      }
                    )
                  : "0"}
                % {t.ofRevenue}
              </p>
            </article>

            {/* GROWTH INSIGHT */}

            <article className="instructor-revenue-analytics__growth-card">
              <div className="instructor-revenue-analytics__insight-icon">
                <TrendingUp
                  size={18}
                  strokeWidth={1.7}
                />
              </div>

              <span className="instructor-revenue-analytics__insight-eyebrow">
                {t.growth}
              </span>

              <h3>
                {revenueGrowth > 0
                  ? t.positive
                  : revenueGrowth < 0
                    ? t.negative
                    : t.neutral}
              </h3>

              <strong>
                {growthLabel(
                  revenueGrowth,
                  locale
                )}
              </strong>

              <p>{t.comparison}</p>
            </article>
          </div>

          {/* COURSE REVENUE BREAKDOWN */}

          <div className="instructor-revenue-analytics__breakdown">
            <div className="instructor-revenue-analytics__breakdown-heading">
              <div>
                <span className="instructor-revenue-analytics__eyebrow">
                  <Wallet
                    size={14}
                    aria-hidden="true"
                  />
                  {t.breakdown}
                </span>

                <p>{t.breakdownDescription}</p>
              </div>
            </div>

            <div className="instructor-revenue-analytics__course-list">
              {courses.map((course, index) => {
                const percentage =
                  analytics.revenue > 0
                    ? (course.revenue /
                        analytics.revenue) *
                      100
                    : 0;

                return (
                  <div
                    className="instructor-revenue-analytics__course"
                    key={course.id}
                  >
                    <span className="instructor-revenue-analytics__course-rank">
                      {String(index + 1).padStart(2, "0")}
                    </span>

                    <div className="instructor-revenue-analytics__course-main">
                      <div className="instructor-revenue-analytics__course-details">
                        <strong>{course.title}</strong>

                        <span>
                          {numberFormat(
                            percentage,
                            locale,
                            {
                              maximumFractionDigits: 1,
                            }
                          )}
                          %
                        </span>
                      </div>

                      <div className="instructor-revenue-analytics__progress">
                        <span
                          style={{
                            width: `${Math.min(
                              100,
                              Math.max(0, percentage)
                            )}%`,
                          }}
                        />
                      </div>
                    </div>

                    <strong className="instructor-revenue-analytics__course-amount">
                      {moneyFormat(
                        course.revenue,
                        locale,
                        currency
                      )}
                    </strong>
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}
    </section>
  );
}

export default RevenueAnalytics;
