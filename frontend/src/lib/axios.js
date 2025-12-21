import axios from 'axios';

//in production there is nothing called localhost so have to make this dynamic
//import.meta.env.MODE this is given by vite. other envs are:
// import.meta.env.MODE → "development" or "production"
// import.meta.env.DEV → true in dev mode
// import.meta.env.PROD → true in production
// import.meta.env.VITE_SOME_KEY → custom variables from .env files
const BASE_URL = import.meta.env.MODE === "development" ? "http://localhost:5001/api" : "/api"
const api = axios.create({
    baseURL: BASE_URL
})

export default api;