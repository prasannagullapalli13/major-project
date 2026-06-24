import axios from "axios";

const API = "http://localhost:5000";

export const getSchemes = () => axios.get(`${API}/schemes`);
export const createScheme = (data) => axios.post(`${API}/schemes`, data);
export const deleteScheme = (id) => axios.delete(`${API}/schemes/${id}`);