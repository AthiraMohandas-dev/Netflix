import axios from "axios";

const instance = axios.create({
    baseURL: process.env.REACT_APP_baseUrl
});

export default instance