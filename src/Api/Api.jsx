import axios from "axios";

export const fetchApi = axios.create({
    baseURL:"http://localhost:3000/api/"
})
export const fetchLogin = axios.create({
    baseURL:"https://dummyjson.com/"
})