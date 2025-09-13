import axios from 'axios';
const BASE = process.env.REACT_APP_API_BASE || 'http://localhost:5000';
export default axios.create({
  baseURL: BASE + '/api'
});
