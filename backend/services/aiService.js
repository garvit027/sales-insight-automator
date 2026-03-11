import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = process.env.GEMINI_API_KEY ? new GoogleGenerativeAI(process.env.GEMINI_API_KEY) : null;

export const generateAISummary = async (insights) => {

  const prompt = `
Generate a professional executive sales summary.

Total Revenue: ${insights.totalRevenue}
Top Region: ${insights.topRegion}
Top Category: ${insights.topCategory}
Transactions: ${insights.transactions}

Write a concise executive sales report.
`;

  // Local fallback summary generator in case the external AI client is not configured or fails
  const fallbackSummary = () => {
    return `Executive Summary:\nTotal Revenue: $${Number(insights.totalRevenue).toLocaleString()}\nTop Region: ${insights.topRegion}\nTop Category: ${insights.topCategory}\nTransactions: ${insights.transactions}\n\nThis concise report was generated locally because the external AI service was not available.`;
  };

  if (!genAI) {
    console.warn("GEMINI_API_KEY not configured — using local fallback summary.");
    return fallbackSummary();
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-3.1-pro-preview" });

    // Attempt to call the model and normalize different possible response shapes
    const result = await model.generateContent(prompt);

    // Try several common response shapes to extract text safely
    if (result == null) throw new Error("Empty response from generative model");

    // Common: result.candidates[0].content
    if (result.candidates && result.candidates[0] && result.candidates[0].content) {
      return String(result.candidates[0].content).trim();
    }

    // Another possible shape: result.output[0].content.text
    if (result.output && result.output[0] && result.output[0].content && result.output[0].content.text) {
      return String(result.output[0].content.text).trim();
    }

    // Legacy attempt: result.response.text()
    if (result.response && typeof result.response.text === "function") {
      return String(result.response.text()).trim();
    }

    // Fall back to using any text-like field
    const asString = JSON.stringify(result);
    return asString.length ? asString : fallbackSummary();
  } catch (err) {
    console.error("AI generation failed, returning fallback summary:", err);
    return fallbackSummary();
  }
};
