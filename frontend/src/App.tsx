import { BrowserRouter, Routes, Route } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import DashboardPage from "./pages/DashboardPage";
import AIInsightsPage from "./pages/AIInsightsPage";
import ProductsPage from "./pages/ProductsPage";

function Placeholder({ title }: { title: string }) {
  return (
    <div>
      <h1>{title}</h1>
      <p>This section is coming soon.</p>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DashboardLayout />}>

          <Route path="/" element={<DashboardPage />} />

          <Route
            path="/products"
            element={<ProductsPage />}
          />

          <Route
            path="/customers"
            element={<Placeholder title="Customers" />}
          />

          <Route
            path="/sales"
            element={<Placeholder title="Sales" />}
          />

          <Route
            path="/invoices"
            element={<Placeholder title="Invoices" />}
          />

          <Route
            path="/analytics"
            element={<Placeholder title="Analytics" />}
          />

          <Route
            path="/ai-insights"
            element={<AIInsightsPage />}
          />

        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;