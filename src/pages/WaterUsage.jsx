import { useState } from "react";
import {
  waterUsageStats,
  weeklyUsage,
  monthlyUsageChart,
} from "../data/mockData";
import StatCard from "../components/StatCard";
import BarChart from "../components/BarChart";

export default function WaterUsage() {
  const [view, setView] = useState("Weekly");

  const chartData =
    view === "Weekly" ? weeklyUsage : monthlyUsageChart;

  return (
    <div className="page">
      <h2>Water Usage Analytics</h2>
      <p className="subtitle">
        Track your water consumption and identify patterns
      </p>

      {/* STAT CARDS */}
      <div className="stats-grid">
        <StatCard title="Total Usage" value={waterUsageStats.totalUsage} highlight />
        <StatCard title="Average Daily" value={waterUsageStats.avgDaily} />
        <StatCard title="Total Cost" value={waterUsageStats.totalCost} />
        <StatCard title="Trend" value={waterUsageStats.trend} />
      </div>

      {/* CHART HEADER */}
      <div className="chart-header">
        <h3>Consumption Overview</h3>

        <div className="toggle">
          {["Weekly", "Monthly"].map(item => (
            <button
              key={item}
              className={view === item ? "active" : ""}
              onClick={() => setView(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* CHART */}
      <BarChart data={chartData} />
    </div>
  );
}
