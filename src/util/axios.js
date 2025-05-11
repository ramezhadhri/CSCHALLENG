
import axios from "axios";

const instance = axios.create({
  //baseURL: "https://localhost:7059",
  baseURL: "https://neosign-dev.elisecloud.tn/NeoSign",

 
  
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
