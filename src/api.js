import axios from "axios";

const API = "https://fakestoreapi.com";

export const getProducts = () => axios.get(`${API}/products`);
export const getUsers = () => axios.get(`${API}/users`);
export const getCategories = () => axios.get(`${API}/products/categories`);
