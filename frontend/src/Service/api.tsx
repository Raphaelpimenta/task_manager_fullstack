import axios from "axios"

export const my_api = import.meta.env.VITE_API_URL

export const api = axios.create({
    baseURL: my_api,
    headers: {
      "Content-Type": "application/json",
    }
  })