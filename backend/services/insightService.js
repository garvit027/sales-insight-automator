export const generateInsights = (data) => {
  if (!data || data.length === 0) return { transactions: 0 };

  const keys = Object.keys(data[0]);
  const insights = {
    transactions: data.length,
    keyHighlights: []
  };

  const columnStats = {};

  // Initialize stats containers
  keys.forEach(key => {
    columnStats[key] = {
      isNumeric: true,
      sum: 0,
      frequencies: {}
    };
  });

  // Single pass data processing
  data.forEach((row) => {
    keys.forEach(key => {
      const val = row[key];
      
      // Numeric tracking
      if (columnStats[key].isNumeric) {
        const num = Number(val);
        if (!isNaN(num) && val !== "" && val !== null) {
          columnStats[key].sum += num;
        } else if (val !== undefined && val !== null && val !== "") {
          columnStats[key].isNumeric = false;
        }
      }

      // Frequency tracking for categories
      if (val !== undefined && val !== null && val !== "") {
        columnStats[key].frequencies[val] = (columnStats[key].frequencies[val] || 0) + 1;
      }
    });
  });

  // Finalize insights
  keys.forEach(key => {
    const stats = columnStats[key];
    
    // Find top frequency (Mode) and top 5 items
    const sortedFreqs = Object.entries(stats.frequencies)
      .sort((a, b) => b[1] - a[1]);
    
    if (sortedFreqs.length > 0) {
      insights[`top${key}`] = sortedFreqs[0][0];
      // Keep top 5 for richer summarization
      insights[`${key}Distribution`] = sortedFreqs.slice(0, 5).map(([name, count]) => ({ name, count }));
    }

    if (stats.isNumeric) {
      insights[`total${key}`] = stats.sum;
      insights.keyHighlights.push({
        label: `Total ${key}`,
        value: stats.sum.toLocaleString()
      });
    } else if (sortedFreqs.length > 0) {
      insights.keyHighlights.push({
        label: `Most Common ${key}`,
        value: sortedFreqs[0][0]
      });
    }
  });

  // BACKWARD COMPATIBILITY: Ensure current UI expectations are met if possible
  insights.totalRevenue = insights.totalRevenue || insights.totalAmount || insights.totalPrice || 0;
  insights.topRegion = insights.topRegion || insights.topLocation || "N/A";
  insights.topCategory = insights.topCategory || insights.topProduct_Category || insights.topType || "N/A";
  
  // Create regionData/categoryData for legacy components if still used temporarily
  insights.regionData = insights.RegionDistribution || [];
  insights.categoryData = insights.Product_CategoryDistribution || [];

  return insights;
};
