import { NavLink, Outlet } from "react-router-dom";
import {
  LayoutDashboard,
  Package,
  Users,
  ShoppingCart,
  FileText,
  BarChart3,
  Sparkles,
} from "lucide-react";

const menuItems = [
  { name: "Dashboard", path: "/", icon: LayoutDashboard },
  { name: "Products", path: "/products", icon: Package },
  { name: "Customers", path: "/customers", icon: Users },
  { name: "Sales", path: "/sales", icon: ShoppingCart },
  { name: "Invoices", path: "/invoices", icon: FileText },
  { name: "Analytics", path: "/analytics", icon: BarChart3 },
  { name: "AI Insights", path: "/ai-insights", icon: Sparkles },
];

function DashboardLayout() {
  return (
    <div className="app">
      <aside className="sidebar">
        <div className="logo">
          <div className="logo-icon">S</div>
          <span>Sentio AI</span>
        </div>

        <nav>
          {menuItems.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  isActive ? "nav-item active" : "nav-item"
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="ai-card">
          <Sparkles size={20} />
          <div>
            <strong>Sentio AI</strong>
            <p>Intelligence Copilot</p>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="welcome">
            <h2>Good morning 👋</h2>
            <p>Here's what's happening with your business.</p>
          </div>

          <div className="profile">
            <div className="avatar">K</div>
          </div>
        </header>

        <section className="page-content">
          <Outlet />
        </section>
      </main>
    </div>
  );
}

export default DashboardLayout;