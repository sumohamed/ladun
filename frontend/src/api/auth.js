import axios from "axios";
const BASE_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
	baseURL: BASE_URL,
	withCredentials: true, // عشان الكوكي تتبعت وتتستلم
});

// نطلّع رسالة الخطأ اللي جاية من الباك إند
api.interceptors.response.use(
	(res) => res,
	(err) => {
		const message = err.response?.data?.message || "حصل خطأ";
		return Promise.reject(new Error(message));
	},
);

export const registerApi = (body) =>
	api.post("auth/register", body).then((r) => r.data);

export const loginApi = (body) =>
	api.post("auth/login", body).then((r) => r.data);

export const logoutApi = () => api.post("auth/logout").then((r) => r.data);

export const forgotPasswordApi = (body) =>
	api.post("auth/forget-password", body).then((r) => r.data);

export const resetPasswordApi = ({ token, password }) =>
	api.patch(`auth/reset-password/${token}`, { password }).then((r) => r.data);

export const getMeApi = () => api.get("auth/profile").then((r) => r.data.user);
