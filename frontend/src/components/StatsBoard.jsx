import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { TrendingUp, Users, DollarSign, Activity, FileText } from "lucide-react";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from "recharts";
import "../styles/stats.css";

const placeholderData = [
  { name: 'Mon', value: 4000 },
  { name: 'Tue', value: 3000 },
  { name: 'Wed', value: 2000 },
  { name: 'Thu', value: 2780 },
  { name: 'Fri', value: 1890 },
  { name: 'Sat', value: 2390 },
  { name: 'Sun', value: 3490 },
];

export default function StatsBoard({ data }) {
  const isDataAvailable = Boolean(data && data.insights);
  const insights = isDataAvailable ? data.insights : {};
  
  const stats = [
    { title: "Total Revenue", value: `$${(insights.totalRevenue || 0).toLocaleString()}`, icon: <DollarSign size={20} />, active: isDataAvailable },
    { title: "Transactions", value: (insights.transactions || 0).toLocaleString(), icon: <Activity size={20} />, active: isDataAvailable },
    { title: "Top Driver", value: insights.topCategory || "N/A", icon: <TrendingUp size={20} />, active: isDataAvailable },
    { title: "Leading Segment", value: insights.topRegion || "N/A", icon: <Users size={20} />, active: isDataAvailable }
  ];

  // Dynamically find distribution keys for list rendering
  const distributions = Object.entries(insights)
    .filter(([key, value]) => key.endsWith("Distribution") && Array.isArray(value) && value.length > 0)
    .slice(0, 3); // Limit to top 3 dimensions to keep UI clean

  return (
    <div className="stats-container">
      <div className="stats-grid">
        {stats.map((stat, i) => (
          <motion.div 
            key={i}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
          >
            <div className="stat-header">
              <span className="stat-title">{stat.title}</span>
              <div className="stat-icon">{stat.icon}</div>
            </div>
            <div className="stat-value">{stat.value}</div>
            {!stat.active && <div className="stat-placeholder">Sample Data</div>}
          </motion.div>
        ))}
      </div>

      <div className="insights-grid">
        {distributions.length > 0 ? distributions.map(([key, list], i) => (
          <motion.div 
            key={key}
            className="insight-list-card"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 + (i * 0.1) }}
          >
            <div className="insight-header">
              <h4>Top {key.replace("Distribution", "")}</h4>
            </div>
            <div className="insight-items">
              {list.map((item, idx) => (
                <div key={idx} className="insight-row">
                  <span className="insight-name">{item.name}</span>
                  <span className="insight-count">{item.count.toLocaleString()}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )) : (
          <div className="no-data-hint">
            Collect and upload data to see detailed distribution breakdowns.
          </div>
        )}
      </div>

      <AnimatePresence>
        {isDataAvailable && data.summary && (
          <motion.div 
            className="ai-summary-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            <div className="ai-summary-header">
              <FileText size={20} color="#8b5cf6" />
              <h3>AI Data Interpretation</h3>
            </div>
            <div className="ai-markdown-content">
              {data.summary.split('\n').map((line, i) => {
                if (line.startsWith('###')) return <h4 key={i}>{line.replace('###', '').trim()}</h4>;
                if (line.startsWith('-')) return <li key={i}>{line.replace('-', '').trim()}</li>;
                return <p key={i}>{line}</p>;
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
