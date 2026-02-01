import axios from "axios";

let axiosinstance = axios.create(
    { baseURL: "https://jobpor-24dq.onrender.com/" }
)

export default axiosinstance