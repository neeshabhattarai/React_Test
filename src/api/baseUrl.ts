import axios, { AxiosError } from "axios";

export const apiClient = axios.create({
  baseURL: "https://dummyjson.com",
  timeout: 1000,
});
apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response) {
        console.log("Server error:", error.response.status);
      } else if (error.request) {
        console.log("No response received from server");
      } else {
        console.log("Request configuration error:", error.message);
      }
      if(error.response?.status===401){
        console.log("Unauthorized")
      }
      return Promise.reject(error);
    }
);
