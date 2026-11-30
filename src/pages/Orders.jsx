import { useMemo, useState } from "react";
import {
  Search,
  SlidersHorizontal,
  Download,
  ChevronLeft,
  ChevronRight,
  ShoppingBag,
} from "lucide-react";

import { recentOrders } from "../data/dashboardData";
import { exportCSV } from "../utils/exportCSV";

const PAGE_SIZE = 6;

const normalizeOrder = (order, index) => ({
  id: order.id ?? order.orderId ?? `ORD-${1048 + index}`,
  customer: order.customer ?? order.name ?? "Guest Customer",
  email: order.email ?? "customer@example.com",
  product: order.product ?? order.items ?? "Online Purchase",
  date: order.date ?? "Nov 24, 2026",
  amount: order.amount ?? order.total ?? "$120.00",
  status: String(order.status ?? "Pending").toLowerCase(),
});

const statusLabels = {
  completed: "Completed",
  pending: "Pending",
  processing: "Processing",
  cancelled: "Cancelled",
  shipped: "Shipped",
};

export default function Orders() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const orders = useMemo(() => recentOrders.map(normalizeOrder), []);

  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const searchMatch = [order.id, order.customer, order.email, order.product]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch =
        statusFilter === "all" || order.status === statusFilter;

      return searchMatch && statusMatch;
    });
  }, [orders, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredOrders.length / PAGE_SIZE));
  const safePage = Math.min(currentPage, totalPages);

  const visibleOrders = filteredOrders.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const changeFilter = (value) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const changeSearch = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };
  const handleExport = () => {
    exportCSV("nexora-orders", orders, [
      { key: "id", label: "Order ID" },
      { key: "customer", label: "Customer" },
      { key: "email", label: "Email" },
      { key: "product", label: "Product" },
      { key: "amount", label: "Amount" },
      { key: "status", label: "Status" },
      { key: "date", label: "Date" },
    ]);
  };
  return (
    <div className="nx-page nx-orders-page">
      <div className="nx-page-heading">
        <div>
          <span className="nx-eyebrow">SALES MANAGEMENT</span>
          <h1>Orders</h1>
          <p>Manage and track all customer orders in one place.</p>
        </div>

        <button className="nx-btn nx-btn-secondary" onClick={handleExport}>
          <Download size={16} />
          Export
        </button>
      </div>

      <div className="nx-order-summary">
        <div>
          <span className="nx-order-summary-icon">
            <ShoppingBag size={19} />
          </span>
          <div>
            <span>Total Orders</span>
            <strong>{orders.length}</strong>
          </div>
        </div>

        <div>
          <span className="nx-order-summary-dot nx-dot-green" />
          <div>
            <span>Completed</span>
            <strong>
              {orders.filter((order) => order.status === "completed").length}
            </strong>
          </div>
        </div>

        <div>
          <span className="nx-order-summary-dot nx-dot-orange" />
          <div>
            <span>Pending</span>
            <strong>
              {orders.filter((order) => order.status === "pending").length}
            </strong>
          </div>
        </div>

        <div>
          <span className="nx-order-summary-dot nx-dot-red" />
          <div>
            <span>Cancelled</span>
            <strong>
              {orders.filter((order) => order.status === "cancelled").length}
            </strong>
          </div>
        </div>
      </div>

      <section className="nx-panel nx-orders-table-panel">
        <div className="nx-orders-toolbar">
          <div>
            <h2>All Orders</h2>
            <p>View and manage your recent transactions.</p>
          </div>

          <div className="nx-orders-controls">
            <label className="nx-orders-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search orders..."
                value={search}
                onChange={(event) => changeSearch(event.target.value)}
              />
            </label>

            <label className="nx-orders-filter">
              <SlidersHorizontal size={16} />
              <select
                value={statusFilter}
                onChange={(event) => changeFilter(event.target.value)}
              >
                <option value="all">All Status</option>
                <option value="completed">Completed</option>
                <option value="processing">Processing</option>
                <option value="pending">Pending</option>
                <option value="shipped">Shipped</option>
                <option value="cancelled">Cancelled</option>
              </select>
            </label>
          </div>
        </div>

        <div className="nx-table-scroll">
          <table className="nx-table nx-orders-table">
            <thead>
              <tr>
                <th>Order ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Date</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {visibleOrders.map((order) => (
                <tr key={order.id}>
                  <td className="nx-order-id">{order.id}</td>

                  <td>
                    <div className="nx-order-customer">
                      <span className="nx-customer-avatar">
                        {order.customer.charAt(0).toUpperCase()}
                      </span>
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
                    <span className={`nx-status nx-status-${order.status}`}>
                      <i />
                      {statusLabels[order.status] ?? order.status}
                    </span>
                  </td>
                </tr>
              ))}

              {visibleOrders.length === 0 && (
                <tr>
                  <td colSpan="6">
                    <div className="nx-orders-empty">
                      <Search size={25} />
                      <strong>No orders found</strong>
                      <span>Try changing your search or filter.</span>
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="nx-orders-pagination">
          <span>
            Showing{" "}
            {filteredOrders.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}
            {" – "}
            {Math.min(safePage * PAGE_SIZE, filteredOrders.length)}
            {" of "}
            {filteredOrders.length} orders
          </span>

          <div>
            <button
              type="button"
              aria-label="Previous page"
              disabled={safePage <= 1}
              onClick={() => setCurrentPage((page) => Math.max(1, page - 1))}
            >
              <ChevronLeft size={17} />
            </button>

            <strong>{safePage}</strong>
            <span>of {totalPages}</span>

            <button
              type="button"
              aria-label="Next page"
              disabled={safePage >= totalPages}
              onClick={() =>
                setCurrentPage((page) => Math.min(totalPages, page + 1))
              }
            >
              <ChevronRight size={17} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
