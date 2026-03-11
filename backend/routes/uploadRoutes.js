import express from "express";
import multer from "multer";
import fs from "fs";
import path from "path";
import { handleFileUpload } from "../controllers/uploadController.js";

const router = express.Router();

const uploadDir = path.join(process.cwd(), "uploads");
if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB limit
});

/**
 * @swagger
 * /upload:
 *   post:
 *     summary: Upload Sales Data
 *     description: Accepts a `.csv` or `.xlsx` file along with an email address. Parses the data, stores it in MongoDB, generates an AI executive summary, and emails the user.
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *                 description: The sales data file (.csv or .xlsx)
 *               email:
 *                 type: string
 *                 description: Recipient's email address
 *     responses:
 *       200:
 *         description: Successfully processed the file and sent the email.
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 status:
 *                   type: string
 *                   example: success
 *                 summary:
 *                   type: string
 *                   example: "The Q1 2026 data indicates robust growth..."
 *                 insights:
 *                   type: object
 *       400:
 *         description: Bad request (missing file or email)
 *       429:
 *         description: Too many requests (rate limited)
 *       500:
 *         description: Server error processing the file
 */
router.post("/upload", upload.single("file"), handleFileUpload);

export default router;
