export default function StatCard({ title, value, subtitle, highlight }) {
  return (
    <div className={`stat-card ${highlight ? "highlight" : ""}`}>
      <p className="stat-title">{title}</p>
      <h3 className="stat-value">{value}</h3>
      {subtitle && <span className="stat-sub">{subtitle}</span>}
    </div>
  );
}
