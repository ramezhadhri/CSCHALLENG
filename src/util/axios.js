
import axios from "axios";

const instance = axios.create({
  baseURL: "http://192.168.1.15:7059",
 
  
});
instance.interceptors.request.use((config) => {
  const token = localStorage.getItem("authToken");
  console.log("Token from localStorage:", token);
  
  if (token) {
    console.log("Adding Authorization header");
    config.headers.Authorization = `Bearer ${token}`;
    console.log("Final headers:", config.headers);
  }
  return config;
});

export default instance;
