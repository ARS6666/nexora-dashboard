import {
  Activity,
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CalendarDays,
  Download,
  MousePointerClick,
  ShoppingCart,
  Users,
} from "lucide-react";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const monthlyData = [
  { month: "Jan", revenue: 12500, orders: 320 },
  { month: "Feb", revenue: 14800, orders: 390 },
  { month: "Mar", revenue: 13200, orders: 350 },
  { month: "Apr", revenue: 17600, orders: 460 },
  { month: "May", revenue: 19400, orders: 510 },
  { month: "Jun", revenue: 16800, orders: 440 },
  { month: "Jul", revenue: 21800, orders: 590 },
  { month: "Aug", revenue: 23600, orders: 620 },
  { month: "Sep", revenue: 20900, orders: 560 },
  { month: "Oct", revenue: 26400, orders: 710 },
  { month: "Nov", revenue: 28900, orders: 780 },
  { month: "Dec", revenue: 32500, orders: 860 },
];

const trafficData = [
  { name: "Direct", value: 38, color: "#635bff" },
  { name: "Social", value: 27, color: "#24b8a5" },
  { name: "Search", value: 22, color: "#f5a623" },
  { name: "Referral", value: 13, color: "#ed6b9b" },
];

const analyticsStats = [
  {
    title: "Total Revenue",
    value: "$284,520",
    change: "+12.8%",
    positive: true,
    icon: BarChart3,
  },
  {
    title: "Total Orders",
    value: "8,549",
    change: "+8.2%",
    positive: true,
    icon: ShoppingCart,
  },
  {
    title: "Active Users",
    value: "24,892",
    change: "+18.4%",
    positive: true,
    icon: Users,
  },
  {
    title: "Conversion Rate",
    value: "3.64%",
    change: "-0.6%",
    positive: false,
    icon: MousePointerClick,
  },
];

const formatCurrency = (value) =>
  `$${Number(value).toLocaleString("en-US")}`;

export default function Analytics() {
  return (
    <div className="nx-page nx-analytics">
      <div className="nx-page-heading">
        <div>
          <span className="nx-eyebrow">PERFORMANCE</span>
          <h1>Analytics</h1>
          <p>Track your business performance and understand your growth.</p>
        </div>

        <button className="nx-outline-button" type="button">
          <Download size={17} />
          Export Report
        </button>
      </div>

      <div className="nx-analytics-stats">
        {analyticsStats.map((item) => {
          const Icon = item.icon;

          return (
            <div className="nx-analytics-stat" key={item.title}>
              <div className="nx-analytics-stat-top">
                <span>{item.title}</span>
                <span className="nx-analytics-stat-icon">
                  <Icon size={19} />
                </span>
              </div>

              <strong>{item.value}</strong>

              <div className="nx-analytics-stat-bottom">
                <span className={item.positive ? "nx-positive" : "nx-negative"}>
                  {item.positive ? (
                    <ArrowUpRight size={15} />
                  ) : (
                    <ArrowDownRight size={15} />
                  )}
                  {item.change}
                </span>
                <span>vs. last period</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="nx-analytics-grid">
        <section className="nx-panel nx-analytics-revenue">
          <div className="nx-panel-heading">
            <div>
              <h2>Revenue Overview</h2>
              <p>Your monthly revenue performance</p>
            </div>

            <span className="nx-chart-period">This year</span>
          </div>

          <div className="nx-chart-legend">
            <span><i className="nx-legend-purple" /> Revenue</span>
            <span><i className="nx-legend-teal" /> Orders</span>
          </div>

          <div className="nx-analytics-chart">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="nxRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#635bff" stopOpacity={0.2} />
                    <stop offset="95%" stopColor="#635bff" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#edf0f5" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9299a8", fontSize: 12 }} />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#9299a8", fontSize: 12 }}
                  tickFormatter={(value) => `$${value / 1000}k`}
                />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#635bff"
                  strokeWidth={3}
                  fill="url(#nxRevenueGradient)"
                  activeDot={{ r: 5 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="nx-panel nx-traffic-panel">
          <div className="nx-panel-heading">
            <div>
              <h2>Traffic Sources</h2>
              <p>Where your visitors come from</p>
            </div>
            <Activity size={19} className="nx-muted-icon" />
          </div>

          <div className="nx-traffic-chart">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={trafficData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={66}
                  outerRadius={94}
                  paddingAngle={4}
                  stroke="none"
                >
                  {trafficData.map((item) => (
                    <Cell key={item.name} fill={item.color} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>

            <div className="nx-traffic-center">
              <strong>100%</strong>
              <span>Total traffic</span>
            </div>
          </div>

          <div className="nx-traffic-legend">
            {trafficData.map((item) => (
              <div key={item.name}>
                <span><i style={{ background: item.color }} />{item.name}</span>
                <strong>{item.value}%</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="nx-panel nx-orders-chart-panel">
          <div className="nx-panel-heading">
            <div>
              <h2>Orders Performance</h2>
              <p>Monthly order volume</p>
            </div>
            <span className="nx-chart-period">12 months</span>
          </div>

          <div className="nx-orders-chart">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} barSize={24}>
                <CartesianGrid stroke="#edf0f5" strokeDasharray="4 4" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#9299a8", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#9299a8", fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="orders" fill="#635bff" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  );
}