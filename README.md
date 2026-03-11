# Sales Insight Automator - Engineer's Log

## The Project
The **Sales Insight Automator** is a secure, containerized, quick-response prototype built for the Rabbitt AI team. It takes chaotic, massive dataset uploads (like `.csv` or `.xlsx`) and uses Google Gemini inside an isolated backend environment to generate AI executive summaries and data-driven charts, directly into leadership's email inboxes. 

## Infrastructure & DevOps Deliverables Completed
1. **Containerization:** Built a `docker-compose.yml` orchestrating an Nginx+Vite frontend and a Node.js backend.
2. **Database:** Scaled up from local JSON files to integrating an external **MongoDB Cluster** via Mongoose to maintain persistent states.
3. **CI/CD Pipeline:** Created a GitHub Actions pipeline (`.github/workflows/ci.yml`) to validate PR builds automatically.
4. **Interactive Documentation:** Designed a live, interactive API documentation interface using Swagger/OpenAPI available at `/api-docs`.

## Security Measures (The "Secured Endpoints" Requirement)
To protect this application against common vulnerabilities and resource abuse within our production ecosystem:
- **Helmet:** Added `helmet()` to secure HTTP headers, guarding against XSS, clickjacking, and mime-sniffing.
- **Express Rate Limiting:** Bound the upload routes to `express-rate-limit` to heavily restrict spam/DDoS. Max 100 requests per 15 minutes per IP.
- **Payload Restrictions:** Configured Multer to strictly accept standard spreadsheet formats and aggressively block excessive uploads (caps forced tightly at 5MB).
- **Graceful Handling of Secrets:** Variables like `GEMINI_API_KEY` and `MONGO_URI` are fully obfuscated across environments using strict server-side processing only. No keys are ever exposed to the client.

## How to Run the Environment Locally

If you are a developer looking to spin up the entire cluster on your machine:

1. Clone or clone-and-download the repository.
2. Navigate to `/backend` and create your `.env` file from the provided `.env.example`:
   ```bash
   PORT=5001
   GEMINI_API_KEY=your_gemini_key
   EMAIL_USER=your_gmail
   EMAIL_PASS=your_gmail_app_key
   MONGO_URI=mongodb_cluster_string
   ```
3. From the root directory, simply run:
   ```bash
   docker-compose up --build
   ```
4. The dashboard will be live at `http://localhost:8080/`
5. The API documentation is alive at `http://localhost:5001/api-docs`
# sales-insight-automator
