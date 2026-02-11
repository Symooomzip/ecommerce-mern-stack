import axios from "axios";

const user = JSON.parse(localStorage.getItem("persist:root"))?.user;
const currentUser = user && JSON.parse(user).currentUser;
let TOKEN = currentUser?.accessToken;
const BASE_URL = "http://localhost:5000/api/";
TOKEN = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6IjY1OGRmM2JkMDIzMTQwM2RmOTg2N2MwMyIsImlzQWRtaW4iOnRydWUsImlhdCI6MTcwNDA1NTM3MiwiZXhwIjoxNzA0MzE0NTcyfQ.E-SObdwg9-Pv8HmgzwXgBvhxFnE8cLA5qKQcjjztZGs"
//   JSON.parse(JSON.parse(localStorage.getItem("persist:root")).user).currentUser
//     .accessToken || "";


export const publicRequest = axios.create({
  baseURL: BASE_URL,
});
 
export const userRequest = axios.create({
  baseURL: BASE_URL,
  header: { token: `Bearer ${TOKEN}` },
});