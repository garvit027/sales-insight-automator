import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:5001/api",
});

export const uploadFile = async (file, email) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("email", email);

  const response = await API.post("/upload", formData);
  return response.data;
};
