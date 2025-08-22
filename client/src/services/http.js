import axios from "axios";



export const http = axios.create({
  baseURL:"http://localhost:5000/api", 
  withCredentials: true,
  headers: { "Content-Type": "application/json" },
  timeout: 10000,
});

// app.interceptors.response.use(
//   (res) => res,
//   async (err) => {
//     const originalConfig = err.config;
//     if (err.response.status === 401 && !originalConfig._retry) {
//       originalConfig._retry = true;
//       try {
//         const { data } = await axios.get(`${BASE_URL}/auth/refresh-token`, {
//           withCredentials: true,
//         });
//         if (data) return app(originalConfig);
//       } catch (error) {
//         return Promise.reject(error);
//       }
//     }
//     return Promise.reject(err);
//   }
// );


