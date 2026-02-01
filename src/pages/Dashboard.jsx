

import UserCard from "../components/UserCard.jsx";
import UsageChart from "../components/UsageChart.jsx";
import LocationCard from "../components/LocationCard.jsx";
import WaterQuality from "../components/WaterQuality.jsx";

export default function Dashboard() {
  return (
    <div className="page">
      <h2>Dashboard Overview</h2>

      <UserCard />

      <div className="dashboard-grid">
        <UsageChart />

        <div className="right-column">
          <LocationCard />
          <WaterQuality />
        </div>
      </div>
    </div>
  );
}

