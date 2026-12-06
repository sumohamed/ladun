import { useMutation } from "@tanstack/react-query";
import {
	registerApi,
	loginApi,
	logoutApi,
	forgotPasswordApi,
	resetPasswordApi,
} from "@/api/auth.js";

export const useAuth = () => {
	const register = useMutation({ mutationFn: registerApi });
	const login = useMutation({ mutationFn: loginApi });
	const logout = useMutation({ mutationFn: logoutApi });
	const forgotPassword = useMutation({ mutationFn: forgotPasswordApi });
	const resetPassword = useMutation({ mutationFn: resetPasswordApi });

	return { register, login, logout, forgotPassword, resetPassword };
};
