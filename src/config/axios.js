import axios from "axios";

const clienteAxios = axios.create({
  baseURL: "https://rest-mongodb-18rp.onrender.com/"
  //baseURL: "http://localhost:3001",
});

export default clienteAxios;
