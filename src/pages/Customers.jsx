import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Users,
  UserCheck,
  UserX,
  Wallet,
  ChevronLeft,
  ChevronRight,
  Mail,
  Phone,
} from "lucide-react";

import { customers } from "../data/managementData";
import { exportCSV } from "../utils/exportCSV";

const PAGE_SIZE = 6;

const formatMoney = (value) => `$${Number(value).toLocaleString("en-US")}`;

export default function Customers() {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);

  const activeCount = customers.filter(
    (customer) => customer.status === "active",
  ).length;

  const inactiveCount = customers.length - activeCount;

  const totalSpent = customers.reduce(
    (sum, customer) => sum + customer.spent,
    0,
  );

  const filteredCustomers = useMemo(() => {
    return customers.filter((customer) => {
      const searchMatch = [
        customer.name,
        customer.email,
        customer.id,
        customer.phone,
      ]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const statusMatch = filter === "all" || customer.status === filter;

      return searchMatch && statusMatch;
    });
  }, [search, filter]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCustomers.length / PAGE_SIZE),
  );

  const safePage = Math.min(page, totalPages);

  const visibleCustomers = filteredCustomers.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const updateSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const updateFilter = (value) => {
    setFilter(value);
    setPage(1);
  };
  const handleExport = () => {
    exportCSV("nexora-customers", customers, [
      { key: "id", label: "Customer ID" },
      { key: "name", label: "Name" },
      { key: "email", label: "Email" },
      { key: "phone", label: "Phone" },
      { key: "orders", label: "Orders" },
      { key: "totalSpent", label: "Total Spent" },
      { key: "joined", label: "Joined Date" },
      { key: "status", label: "Status" },
    ]);
  };
  return (
    <div className="nx-page nx-customers-page">
      <div className="nx-page-heading">
        <div>
          <span className="nx-eyebrow">CUSTOMER MANAGEMENT</span>
          <h1>Customers</h1>
          <p>Understand your audience and manage customer relationships.</p>
        </div>

        <button className="nx-primary-button" type="button" onClick={handleExport}>
          <Download size={17} />
          Export Customers
        </button>
      </div>

      <div className="nx-customer-stats">
        <div className="nx-customer-stat">
          <span className="nx-customer-stat-icon purple">
            <Users size={20} />
          </span>
          <div>
            <span>Total Customers</span>
            <strong>{customers.length.toLocaleString("en-US")}</strong>
          </div>
        </div>

        <div className="nx-customer-stat">
          <span className="nx-customer-stat-icon green">
            <UserCheck size={20} />
          </span>
          <div>
            <span>Active Customers</span>
            <strong>{activeCount}</strong>
          </div>
        </div>

        <div className="nx-customer-stat">
          <span className="nx-customer-stat-icon orange">
            <UserX size={20} />
          </span>
          <div>
            <span>Inactive Customers</span>
            <strong>{inactiveCount}</strong>
          </div>
        </div>

        <div className="nx-customer-stat">
          <span className="nx-customer-stat-icon blue">
            <Wallet size={20} />
          </span>
          <div>
            <span>Total Customer Spending</span>
            <strong>{formatMoney(totalSpent)}</strong>
          </div>
        </div>
      </div>

      <section className="nx-panel nx-management-panel">
        <div className="nx-management-toolbar">
          <div>
            <h2>All Customers</h2>
            <p>Manage your registered customers.</p>
          </div>

          <div className="nx-management-controls">
            <label className="nx-management-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search customers..."
                value={search}
                onChange={(event) => updateSearch(event.target.value)}
              />
            </label>

            <select
              className="nx-management-select"
              value={filter}
              onChange={(event) => updateFilter(event.target.value)}
              aria-label="Filter customers by status"
            >
              <option value="all">All Customers</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          </div>
        </div>

        <div className="nx-table-scroll">
          <table className="nx-table nx-management-table">
            <thead>
              <tr>
                <th>Customer</th>
                <th>Customer ID</th>
                <th>Phone</th>
                <th>Orders</th>
                <th>Total Spent</th>
                <th>Joined Date</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {visibleCustomers.map((customer) => (
                <tr key={customer.id}>
                  <td>
                    <div className="nx-management-person">
                      <span className="nx-management-avatar">
                        {customer.name.charAt(0)}
                      </span>
                      <div>
                        <strong>{customer.name}</strong>
                        <span>
                          <Mail size={12} />
                          {customer.email}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="nx-management-id">{customer.id}</td>

                  <td>
                    <span className="nx-phone-cell">
                      <Phone size={12} />
                      {customer.phone}
                    </span>
                  </td>

                  <td>{customer.orders}</td>
                  <td className="nx-management-money">
                    {formatMoney(customer.spent)}
                  </td>
                  <td>{customer.joined}</td>

                  <td>
                    <span className={`nx-management-status ${customer.status}`}>
                      <i />
                      {customer.status === "active" ? "Active" : "Inactive"}
                    </span>
                  </td>
                </tr>
              ))}

              {visibleCustomers.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="nx-management-empty">
                      <Users size={25} />
                      <strong>No customers found</strong>
                      <span>Try another search or filter.</span>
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
            {filteredCustomers.length === 0
              ? 0
              : (safePage - 1) * PAGE_SIZE + 1}
            {" – "}
            {Math.min(safePage * PAGE_SIZE, filteredCustomers.length)}
            {" of "}
            {filteredCustomers.length} customers
          </span>

          <div>
            <button
              type="button"
              aria-label="Previous page"
              disabled={safePage <= 1}
              onClick={() => setPage((value) => Math.max(1, value - 1))}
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
                setPage((value) => Math.min(totalPages, value + 1))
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
