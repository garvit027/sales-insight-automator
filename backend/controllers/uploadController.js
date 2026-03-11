import { parseFile } from "../utils/fileParser.js";
import { generateInsights } from "../services/insightService.js";
import { generateAISummary } from "../services/aiService.js";
import { sendEmail } from "../services/emailService.js";
import { saveRecord } from "../services/dbService.js";

export const handleFileUpload = async (req, res) => {
  try {
    const file = req.file;
    const email = req.body.email;

    if (!file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    console.log(`Processing file: ${file.originalname} for email: ${email}`);

    const salesData = await parseFile(file);
    const insights = generateInsights(salesData);
    const aiSummary = await generateAISummary(insights);

    // Optional: Send Email
    if (email) {
      try {
        await sendEmail(email, aiSummary, insights);
        console.log(`Email successfully sent to ${email}`);
      } catch (emailError) {
        console.error("Email sending failed:", emailError.message);
        // We continue anyway so the user gets their results on-screen
      }
    }

    // Optional: Save to local DB
    try {
      saveRecord({
        email,
        originalFilename: file.originalname,
        savedFilename: file.filename,
        insights,
        aiSummary
      });
    } catch (dbError) {
      console.error("Database save failed:", dbError.message);
    }

    res.json({
      status: "success",
      summary: aiSummary,
      insights: insights
    });

  } catch (error) {
    console.error("Upload controller error:", error);
    res.status(500).json({ error: `Processing failed: ${error.message}` });
  }
};
