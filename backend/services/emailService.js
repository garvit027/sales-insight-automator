import nodemailer from "nodemailer";

export const sendEmail = async (recipient, summary, insights) => {
  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS
    }
  });

  // Convert markdown-ish summary to HTML-ish blocks
  const formattedSummary = summary
    .replace(/### (.*)/g, '<h3 style="color: #6366f1; border-bottom: 1px solid #e2e8f0; padding-bottom: 8px;">$1</h3>')
    .replace(/\n- /g, '<br>• ')
    .replace(/\n\n/g, '</div><div style="margin-bottom: 20px;">');

  const htmlContent = `
    <div style="font-family: 'Segoe UI', Arial, sans-serif; max-width: 650px; margin: 0 auto; color: #334155; line-height: 1.6;">
      <div style="background: linear-gradient(135deg, #6366f1 0%, #4338ca 100%); padding: 30px; border-radius: 12px 12px 0 0; text-align: center;">
        <h2 style="color: #ffffff; margin: 0; font-size: 24px;">AI Sales Insight Automator</h2>
        <p style="color: #e0e7ff; margin: 10px 0 0 0;">Custom Data Intelligence Report</p>
      </div>
      
      <div style="background-color: #ffffff; padding: 30px; border: 1px solid #e2e8f0; border-top: none; border-radius: 0 0 12px 12px;">
        <div style="margin-bottom: 30px;">
          ${formattedSummary}
        </div>

        <div style="background: #f8fafc; padding: 20px; border-radius: 10px; border: 1px solid #e2e8f0;">
          <h4 style="margin: 0 0 15px 0; color: #1e293b;">📊 Quick Stats</h4>
          <table style="width: 100%; border-collapse: collapse;">
            ${(insights.keyHighlights || []).map(h => `
              <tr>
                <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #64748b; font-size: 14px;">${h.label}</td>
                <td style="padding: 8px 0; border-bottom: 1px solid #f1f5f9; color: #0f172a; font-weight: 600; text-align: right;">${h.value}</td>
              </tr>
            `).join('')}
          </table>
        </div>
      </div>
      
      <p style="font-size: 12px; color: #94a3b8; text-align: center; margin-top: 30px;">
        Generated automatically by AI Sales Insight Automator.
      </p>
    </div>
  `;

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: recipient,
    subject: "📊 AI Insight Report: " + (insights.topCategory || "New Data Update"),
    html: htmlContent,
    text: summary // Fallback
  });
};
