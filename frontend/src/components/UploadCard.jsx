import React, { useState, useCallback } from "react";
import { useDropzone } from "react-dropzone";
import { uploadFile } from "../services/api";
import Loader from "./Loader";
import { UploadCloud, File, CheckCircle, XCircle } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import "../styles/upload.css";

export default function UploadCard({ onUploadComplete }) {
  const [file, setFile] = useState(null);
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error' | null
  const [message, setMessage] = useState("");

  const onDrop = useCallback((acceptedFiles) => {
    if (acceptedFiles && acceptedFiles.length > 0) {
      setFile(acceptedFiles[0]);
      setStatus(null);
      setMessage("");
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx']
    },
    maxFiles: 1
  });

  const handleUpload = async () => {
    if (!file || !email) {
      setMessage("Please select a file and enter your email.");
      setStatus("error");
      return;
    }

    try {
      setLoading(true);
      setStatus(null);
      setMessage("");
      
      const res = await uploadFile(file, email);
      
      setStatus("success");
      setMessage("Email sent successfully! Your AI report is on the way.");
      setFile(null);
      setEmail("");
      
      // Pass the returned insights up to App.jsx
      if (onUploadComplete) {
        onUploadComplete({ summary: res.summary, insights: res.insights });
      }
    } catch (err) {
      setStatus("error");
      setMessage("Upload failed. Please try again.");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.div 
      className="upload-card"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="card-header">
        <h2>Sales Data AI</h2>
        <p>Drop your CSV/XLSX file to generate instant insights</p>
      </div>

      <div 
        {...getRootProps()} 
        className={`dropzone ${isDragActive ? 'active' : ''} ${file ? 'has-file' : ''}`}
      >
        <input {...getInputProps()} />
        <AnimatePresence mode="wait">
          {!file ? (
            <motion.div 
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="dropzone-content"
            >
              <UploadCloud size={48} className="cloud-icon" />
              <p>Drag & drop your file here, or <span>click to browse</span></p>
              <span className="formats">Supports .csv, .xlsx</span>
            </motion.div>
          ) : (
            <motion.div 
              key="file"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="file-info"
            >
              <File size={40} className="file-icon" />
              <span className="file-name">{file.name}</span>
              <span className="file-size">{(file.size / 1024).toFixed(1)} KB</span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="input-group">
        <input
          type="email"
          placeholder="Enter recipient email for report"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <motion.button 
        onClick={handleUpload}
        disabled={loading}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
      >
        {loading ? "Processing..." : "Generate AI Report"}
      </motion.button>

      <AnimatePresence>
        {loading && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Loader />
          </motion.div>
        )}

        {status && (
          <motion.div 
            className={`status-message ${status}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            {status === "success" ? <CheckCircle size={20} /> : <XCircle size={20} />}
            <p>{message}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
