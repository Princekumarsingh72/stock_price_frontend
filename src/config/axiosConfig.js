import axios from "axios";

export const BASE_URL = process.env.REACT_APP_BASE_URL;


export const API = axios.create({
    baseURL: BASE_URL,
    withCredentials: true
})

export const isProduction = process.env.REACT_APP_ENVIRONMENT == "production"


API.interceptors.request.use((config) => {
    if (!isProduction) {
        const token = "whdsjhgjf";
        if (token) {
            config.headers.Authorization = `Bearer ${token}`
        }
    }
    return config
}, (error) => {
    return Promise.reject(error)
})