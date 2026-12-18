import axios from "axios";
import { useUser } from "@/lib/AuthContext";
const axiosInstance = axios.create({
  baseURL: process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:5000",
});

export default axiosInstance;
