
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

function StatCard({ title, value, change, positive, icon: Icon, color }) {
  return (
    <article className="nx-stat-card">
      <div className="nx-stat-top">
        <span>{title}</span>

        <div className={`nx-stat-icon nx-stat-${color}`}>
          <Icon size={20} />
        </div>
      </div>

      <h2>{value}</h2>

      <div className="nx-stat-bottom">
        <span className={`nx-stat-change ${positive ? "nx-positive" : "nx-negative"}`}>
          {positive ? <ArrowUpRight size={15} /> : <ArrowDownRight size={15} />}
          {change}
        </span>

        <span>vs. last month</span>
      </div>
    </article>
  );
}

export default StatCard;
