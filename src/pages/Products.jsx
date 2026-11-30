import { useMemo, useState } from "react";
import {
  Search,
  Download,
  Package,
  PackageCheck,
  AlertTriangle,
  XCircle,
  ChevronLeft,
  ChevronRight,
  Plus,
} from "lucide-react";

import { products } from "../data/managementData";
import { exportCSV } from "../utils/exportCSV";

const PAGE_SIZE = 6;

const formatMoney = (value) =>
  `$${Number(value).toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;

const stockLabels = {
  active: "In Stock",
  low: "Low Stock",
  out: "Out of Stock",
};

export default function Products() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [status, setStatus] = useState("all");
  const [page, setPage] = useState(1);

  const inStock = products.filter(
    (product) => product.status === "active",
  ).length;

  const lowStock = products.filter(
    (product) => product.status === "low",
  ).length;

  const outOfStock = products.filter(
    (product) => product.status === "out",
  ).length;

  const categories = [...new Set(products.map((item) => item.category))];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const searchMatch = [product.name, product.id, product.category]
        .join(" ")
        .toLowerCase()
        .includes(search.toLowerCase());

      const categoryMatch = category === "all" || product.category === category;

      const statusMatch = status === "all" || product.status === status;

      return searchMatch && categoryMatch && statusMatch;
    });
  }, [search, category, status]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / PAGE_SIZE),
  );

  const safePage = Math.min(page, totalPages);

  const visibleProducts = filteredProducts.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );

  const resetPage = () => setPage(1);
  const handleExport = () => {
    exportCSV("nexora-products", products, [
      { key: "id", label: "Product ID" },
      { key: "name", label: "Product Name" },
      { key: "category", label: "Category" },
      { key: "price", label: "Price" },
      { key: "stock", label: "Stock" },
      { key: "sold", label: "Sold" },
      { key: "status", label: "Status" },
    ]);
  };
  return (
    <div className="nx-page nx-products-page">
      <div className="nx-page-heading">
        <div>
          <span className="nx-eyebrow">INVENTORY MANAGEMENT</span>
          <h1>Products</h1>
          <p>Manage your catalog, pricing and inventory levels.</p>
        </div>

        <div className="nx-product-heading-actions">
          <button
            className="nx-outline-button"
            type="button"
            onClick={handleExport}
          >
            <Download size={17} />
            Export
          </button>

          <button className="nx-primary-button" type="button">
            <Plus size={17} />
            Add Product
          </button>
        </div>
      </div>

      <div className="nx-product-stats">
        <div className="nx-product-stat">
          <span className="nx-product-stat-icon purple">
            <Package size={20} />
          </span>
          <div>
            <span>Total Products</span>
            <strong>{products.length}</strong>
          </div>
        </div>

        <div className="nx-product-stat">
          <span className="nx-product-stat-icon green">
            <PackageCheck size={20} />
          </span>
          <div>
            <span>In Stock</span>
            <strong>{inStock}</strong>
          </div>
        </div>

        <div className="nx-product-stat">
          <span className="nx-product-stat-icon orange">
            <AlertTriangle size={20} />
          </span>
          <div>
            <span>Low Stock</span>
            <strong>{lowStock}</strong>
          </div>
        </div>

        <div className="nx-product-stat">
          <span className="nx-product-stat-icon red">
            <XCircle size={20} />
          </span>
          <div>
            <span>Out of Stock</span>
            <strong>{outOfStock}</strong>
          </div>
        </div>
      </div>

      <section className="nx-panel nx-management-panel">
        <div className="nx-management-toolbar nx-products-toolbar">
          <div>
            <h2>Product Catalog</h2>
            <p>View and manage your store products.</p>
          </div>

          <div className="nx-management-controls">
            <label className="nx-management-search">
              <Search size={17} />
              <input
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  resetPage();
                }}
              />
            </label>

            <select
              className="nx-management-select"
              value={category}
              onChange={(event) => {
                setCategory(event.target.value);
                resetPage();
              }}
              aria-label="Filter by category"
            >
              <option value="all">All Categories</option>
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>

            <select
              className="nx-management-select"
              value={status}
              onChange={(event) => {
                setStatus(event.target.value);
                resetPage();
              }}
              aria-label="Filter by stock status"
            >
              <option value="all">All Status</option>
              <option value="active">In Stock</option>
              <option value="low">Low Stock</option>
              <option value="out">Out of Stock</option>
            </select>
          </div>
        </div>

        <div className="nx-table-scroll">
          <table className="nx-table nx-management-table nx-products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Product ID</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Units Sold</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {visibleProducts.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="nx-product-cell">
                      <span
                        className="nx-product-thumbnail"
                        style={{ background: product.color }}
                      >
                        {product.initials}
                      </span>
                      <strong>{product.name}</strong>
                    </div>
                  </td>

                  <td className="nx-management-id">{product.id}</td>
                  <td>{product.category}</td>
                  <td className="nx-management-money">
                    {formatMoney(product.price)}
                  </td>
                  <td>{product.stock} units</td>
                  <td>{product.sold}</td>

                  <td>
                    <span className={`nx-product-status ${product.status}`}>
                      <i />
                      {stockLabels[product.status]}
                    </span>
                  </td>
                </tr>
              ))}

              {visibleProducts.length === 0 && (
                <tr>
                  <td colSpan="7">
                    <div className="nx-management-empty">
                      <Package size={25} />
                      <strong>No products found</strong>
                      <span>Try changing your search or filters.</span>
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
            {filteredProducts.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1}
            {" – "}
            {Math.min(safePage * PAGE_SIZE, filteredProducts.length)}
            {" of "}
            {filteredProducts.length} products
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
