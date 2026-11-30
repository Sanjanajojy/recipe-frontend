
import axios from 'axios';

const api = axios.create({
  baseURL: 'https://recipe-server-zg2y.onrender.com'
});

export default api;
