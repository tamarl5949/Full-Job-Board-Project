import axios from 'axios';

// כתובת השרת הסטנדרטית של Node.js
const API_URL = 'http://localhost:5000'; 

const api = axios.create({
    baseURL: API_URL
});

// מידלוור שמזריק אוטומטית את הטוקן לכל בקשה במידה והמשתמש מחובר
api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => {
    return Promise.reject(error);
});

export default api;