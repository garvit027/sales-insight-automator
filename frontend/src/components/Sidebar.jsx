import React from "react";
import { LayoutDashboard, FileSpreadsheet, Settings, LogOut, TrendingUp, Users } from "lucide-react";
import { motion } from "framer-motion";
import "../styles/sidebar.css";

export default function Sidebar() {
  const menuItems = [
    { icon: <LayoutDashboard size={20} />, label: "Dashboard", active: true },
    { icon: <FileSpreadsheet size={20} />, label: "Data Reports" },
    { icon: <TrendingUp size={20} />, label: "Analytics" },
    { icon: <Users size={20} />, label: "Team" },
    { icon: <Settings size={20} />, label: "Settings" },
  ];

  return (
    <motion.aside 
      className="sidebar"
      initial={{ x: -250 }}
      animate={{ x: 0 }}
      transition={{ duration: 0.5, ease: "easeOut" }}
    >
      <div className="sidebar-logo">
        <div className="logo-icon">AI</div>
        <h2>SalesInsight</h2>
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item, index) => (
          <motion.div 
            key={index} 
            className={`nav-item ${item.active ? 'active' : ''}`}
            whileHover={{ x: 5, backgroundColor: "rgba(255, 255, 255, 0.05)" }}
            whileTap={{ scale: 0.98 }}
          >
            {item.icon}
            <span>{item.label}</span>
            {item.active && (
              <motion.div 
                className="active-indicator"
                layoutId="activeIndicator"
                initial={false}
              />
            )}
          </motion.div>
        ))}
      </nav>

      <div className="sidebar-footer">
        <motion.div 
          className="nav-item logout"
          whileHover={{ x: 5, backgroundColor: "rgba(239, 68, 68, 0.1)", color: "#ef4444" }}
        >
          <LogOut size={20} />
          <span>Logout</span>
        </motion.div>
      </div>
    </motion.aside>
  );
}
