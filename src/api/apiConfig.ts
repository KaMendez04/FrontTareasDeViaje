import axios from "axios";

const apiAxios = axios.create({
  baseURL: "https://localhost:7202/api", 
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  }
});

export default apiAxios;