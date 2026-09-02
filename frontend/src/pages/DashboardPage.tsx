import { useEffect, useState } from "react";
import {
  DollarSign,
  ShoppingCart,
  Users,
  Package,
  AlertTriangle,
} from "lucide-react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import api from "../services/api";

interface DashboardSummary {
  total_sales: number;
  total_revenue: number;
  total_customers: number;
  total_products: number;
}

interface MonthlySale {
  month: string;
  revenue: number;
}

interface TopProduct {
  product: string;
  quantity_sold: number;
  revenue: number;
}

interface LowStockProduct {
  product: string;
  stock: number;
}

function DashboardPage() {
  const [summary, setSummary] =
    useState<DashboardSummary | null>(null);

  const [monthlySales, setMonthlySales] =
    useState<MonthlySale[]>([]);

  const [topProducts, setTopProducts] =
    useState<TopProduct[]>([]);

  const [lowStockProducts, setLowStockProducts] =
    useState<LowStockProduct[]>([]);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/dashboard/summary"),
      api.get("/dashboard/monthly-sales"),
      api.get("/dashboard/top-products"),
      api.get("/dashboard/low-stock"),
    ])
      .then(
        ([
          summaryResponse,
          monthlyResponse,
          topProductsResponse,
          lowStockResponse,
        ]) => {
          setSummary(summaryResponse.data);
          setMonthlySales(monthlyResponse.data);
          setTopProducts(topProductsResponse.data);
          setLowStockProducts(lowStockResponse.data);
        }
      )
      .catch((error) => {
        console.error("Failed to load dashboard:", error);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <p>Loading dashboard...</p>;
  }

  if (!summary) {
    return <p>Unable to load dashboard data.</p>;
  }

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${summary.total_revenue.toLocaleString("en-IN")}`,
      icon: DollarSign,
    },
    {
      title: "Total Sales",
      value: summary.total_sales,
      icon: ShoppingCart,
    },
    {
      title: "Customers",
      value: summary.total_customers,
      icon: Users,
    },
    {
      title: "Products",
      value: summary.total_products,
      icon: Package,
    },
  ];

  return (
    <div className="dashboard">

      {/* Dashboard Header */}
      <div className="dashboard-heading">
        <div>
          <h1>Dashboard</h1>
          <p>Here's an overview of your business.</p>
        </div>

        <button className="primary-button">
          + New Sale
        </button>
      </div>

      {/* Statistics Cards */}
      <div className="stats-grid">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="stat-card" key={stat.title}>
              <div className="stat-icon">
                <Icon size={20} />
              </div>

              <div>
                <p>{stat.title}</p>
                <h2>{stat.value}</h2>
              </div>
            </div>
          );
        })}
      </div>

      {/* Revenue Overview */}
      <div className="dashboard-section">
        <div className="section-header">
          <div>
            <h2>Revenue Overview</h2>
            <p>Monthly revenue performance</p>
          </div>
        </div>

        <div className="chart-container">
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={monthlySales}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="#1f2937"
              />

              <XAxis
                dataKey="month"
                stroke="#9ca3af"
              />

              <YAxis
                stroke="#9ca3af"
              />

              <Tooltip />

              <Line
                type="monotone"
                dataKey="revenue"
                stroke="#6366f1"
                strokeWidth={3}
                dot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Top Products */}
      <div className="dashboard-section">
        <div className="section-header">
          <div>
            <h2>Top Products</h2>
            <p>Best performing products</p>
          </div>
        </div>

        <div className="top-products">
          {topProducts.length === 0 ? (
            <p>No product sales available.</p>
          ) : (
            topProducts.map((product) => (
              <div
                className="product-row"
                key={product.product}
              >
                <div>
                  <h3>{product.product}</h3>
                  <p>{product.quantity_sold} sold</p>
                </div>

                <strong>
                  ₹{product.revenue.toLocaleString("en-IN")}
                </strong>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Low Stock */}
      <div className="dashboard-section">
        <div className="section-header">
          <div>
            <h2>Low Stock</h2>
            <p>Products that need restocking</p>
          </div>
        </div>

        <div className="top-products">
          {lowStockProducts.length === 0 ? (
            <p>No low-stock products.</p>
          ) : (
            lowStockProducts.map((product) => (
              <div
                className="product-row"
                key={product.product}
              >
                <div>
                  <h3>{product.product}</h3>
                  <p>
                    <AlertTriangle size={15} />
                    {product.stock} units remaining
                  </p>
                </div>

                <strong>Restock</strong>
              </div>
            ))
          )}
        </div>
      </div>

    </div>
  );
}

export default DashboardPage;