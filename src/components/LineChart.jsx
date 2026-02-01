// src/components/LineChart.jsx
import { monthlyUsage } from "../data/mockData.jsx";

export default function LineChart() {
  return (
    <div className="chart-box">
      <h4>Water Usage per Month</h4>

      <div className="line-chart">
        {monthlyUsage.map((value, index) => (
          <div
            key={index}
            className="line-bar"
            style={{ height: value / 60 }}
          />
        ))}
      </div>
    </div>
  );
}
