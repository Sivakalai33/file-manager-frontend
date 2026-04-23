
import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api'
});

export const uploadFile = (file) => {
  const formData = new FormData();
  formData.append('file', file);

  return API.post('/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};

export const getFiles = () => API.get('/files');

export const deleteFile = (id) => API.delete(`/delete/${id}`);

export const downloadFile = (id) => {
  return `${API.defaults.baseURL}/download/${id}`;
};

export default API;