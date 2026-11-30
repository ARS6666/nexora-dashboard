
import {
  DollarSign,
  ShoppingCart,
  Users,
  Percent,
  ArrowUpRight,
  Download,
  MoreHorizontal,
  ArrowRight,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  BarChart,
  Bar,
} from "recharts";

import StatCard from "../components/StatCard";
import { dashboardStats, revenueData, recentOrders } from "../data/dashboardData";

const statIcons = [DollarSign, ShoppingCart, Users, Percent];

function Dashboard() {
  return (
    <div className="nx-dashboard">
      <div className="nx-page-heading">
        <div>
          <span className="nx-eyebrow">OVERVIEW</span>
          <h1>Welcome back, Alex <span>✦</span></h1>
          <p>Here's what's happening with your business today.</p>
        </div>

        <button className="nx-export-button">
          <Download size={17} />
          Export Report
        </button>
      </div>

      <section className="nx-stats-grid">
        {dashboardStats.map((stat, index) => (
          <StatCard
            key={stat.id}
            {...stat}
            icon={statIcons[index]}
          />
        ))}
      </section>

      <section className="nx-charts-grid">
        <article className="nx-panel nx-revenue-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Revenue Overview</h3>
              <p>Track your revenue performance over time</p>
            </div>

            <button className="nx-more-button" aria-label="More options">
              <MoreHorizontal size={21} />
            </button>
          </div>

          <div className="nx-chart-legend">
            <span><i className="nx-legend-purple" /> Revenue</span>
            <span><i className="nx-legend-blue" /> Orders</span>
          </div>

          <div className="nx-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={revenueData}>
                <defs>
                  <linearGradient id="nxRevenueGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#635bff" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#635bff" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid stroke="#edf0f5" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 12 }} tickFormatter={(value) => `$${value / 1000}k`} />
                <Tooltip formatter={(value) => `$${Number(value).toLocaleString()}`} />
                <Area type="monotone" dataKey="revenue" stroke="#635bff" strokeWidth={2.5} fill="url(#nxRevenueGradient)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </article>

        <article className="nx-panel nx-orders-panel">
          <div className="nx-panel-heading">
            <div>
              <h3>Orders Analytics</h3>
              <p>Monthly order performance</p>
            </div>

            <button className="nx-more-button" aria-label="More options">
              <MoreHorizontal size={21} />
            </button>
          </div>

          <div className="nx-chart-container">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={revenueData}>
                <CartesianGrid stroke="#edf0f5" vertical={false} />
                <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#8992a5", fontSize: 11 }} />
                <YAxis hide />
                <Tooltip />
                <Bar dataKey="orders" fill="#a5a0ff" radius={[5, 5, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </article>
      </section>

      <section className="nx-panel nx-recent-panel">
        <div className="nx-panel-heading">
          <div>
            <h3>Recent Orders</h3>
            <p>You have {recentOrders.length} recent transactions</p>
          </div>

          <button className="nx-view-all">
            View all orders
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="nx-table-wrapper">
          <table className="nx-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
                <th />
              </tr>
            </thead>

            <tbody>
              {recentOrders.map((order) => (
                <tr key={order.id}>
                  <td className="nx-order-id">{order.id}</td>
                  <td>
                    <div className="nx-customer-cell">
                      <div className="nx-customer-avatar">{order.customer.split(" ").map((word) => word[0]).join("")}</div>
                      <div>
                        <strong>{order.customer}</strong>
                        <span>{order.email}</span>
                      </div>
                    </div>
                  </td>
                  <td>{order.product}</td>
                  <td>{order.date}</td>
                  <td className="nx-order-amount">{order.amount}</td>
                  <td>
                    <span className={`nx-status nx-status-${order.status.toLowerCase()}`}>
                      {order.status}
                    </span>
                  </td>
                  <td>
                    <button className="nx-more-button" aria-label={`Options for ${order.id}`}>
                      <MoreHorizontal size={19} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <div className="nx-dashboard-footer">
        <span>© 2026 NEXORA Dashboard. All rights reserved.</span>
        <span>Made for better business decisions <ArrowUpRight size={14} /></span>
      </div>
    </div>
  );
}

export default Dashboard;
