import axios from 'axios';

export const catalogue = axios.create({ baseURL: '/catalogue', timeout: 10000 });
catalogue.interceptors.response.use(response => response, error => {
  if (axios.isCancel(error)) throw error;
  throw new Error(error.response?.data?.error || 'Could not reach the catalogue API.');
});
export const readCatalogue = (path, signal) => catalogue.get(path, { signal }).then(response => response.data);
