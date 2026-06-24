import axios from "axios";

const API = "http://localhost:5000";

export const getComplaints = () => axios.get(`${API}/complaints`);
export const createComplaint = (data) => axios.post(`${API}/complaints`, data);
export const updateComplaint = (id, data) =>
  axios.put(`${API}/complaints/${id}`, data);