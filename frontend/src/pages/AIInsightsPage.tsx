import {
  Sparkles,
  TrendingUp,
  AlertTriangle,
  Lightbulb,
} from "lucide-react";

function AIInsightsPage() {
  return (
    <div className="dashboard">
      <div className="dashboard-heading">
        <div>
          <h1>AI Insights</h1>
          <p>
            Smart recommendations based on your business data.
          </p>
        </div>
      </div>

      {/* AI Overview */}
      <div className="ai-insights-banner">
        <div className="ai-insights-icon">
          <Sparkles size={24} />
        </div>

        <div>
          <h2>Sentio AI</h2>
          <p>
            I've analyzed your current sales and inventory data
            to identify important business insights.
          </p>
        </div>
      </div>

      {/* Insights */}
      <div className="insights-grid">

        {/* Sales Insight */}
        <div className="insight-card">
          <div className="insight-icon">
            <TrendingUp size={20} />
          </div>

          <div>
            <span>Sales Insight</span>
            <h3>Chair is your top-performing product.</h3>
            <p>
              The chair generated ₹13,824 in revenue from
              4 units sold.
            </p>
          </div>
        </div>

        {/* Stock Alert */}
        <div className="insight-card warning">
          <div className="insight-icon">
            <AlertTriangle size={20} />
          </div>

          <div>
            <span>Stock Alert</span>
            <h3>Chair stock is running low.</h3>
            <p>
              Only 4 units are currently available.
              Consider restocking soon.
            </p>
          </div>
        </div>

        {/* Recommendation */}
        <div className="insight-card">
          <div className="insight-icon">
            <Lightbulb size={20} />
          </div>

          <div>
            <span>Recommendation</span>
            <h3>Prioritize your best-selling product.</h3>
            <p>
              Maintaining sufficient stock of high-performing
              products can help avoid missed sales.
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}

export default AIInsightsPage;