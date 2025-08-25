import axios from "axios";

const apiClient = axios.create({
  baseURL: "http://localhost:5000/api", // Your backend API URL
  headers: {
    "Content-Type": "application/json", // Default content type for requests
  },
});

export default apiClient;

// import axios from "axios";

// export default axios.create({
//   baseURL: "http://localhost:5000/api",
// });
