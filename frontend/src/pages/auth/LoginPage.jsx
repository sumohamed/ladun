import { useState } from "react";
import { Form, Input, Label, Button, LinkBtn } from "@/components/atoms";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router";

export const LoginPage = () => {
	const { login } = useAuth();
	const navigate = useNavigate();
	const [loginData, setLoginData] = useState({
		email: "",
		password: "",
	});

	const handleSubmit = (e) => {
		e.preventDefault();
		login.mutate(
			{ email: loginData.email, password: loginData.password },
			{
				onSuccess: () => {
					setLoginData({ email: "", password: "" });
					navigate("/");
				},
				onError: (err) => alert(err.message),
			},
		);
	};

	const handleLoginChange = (e) => {
		const { id, value } = e.target;
		setLoginData((prevData) => ({
			...prevData,
			[id]: value,
		}));
	};

	return (
		<Form formRole="login" formAction={handleSubmit} className="login-form">
			<Label htmlFor="email">Email</Label>
			<Input
				id="email"
				type="email"
				name="email"
				placeholder="Enter your email"
				value={loginData.email}
				onChange={handleLoginChange}
			/>
			<Label htmlFor="password">Password</Label>
			<Input
				id="password"
				type="password"
				name="password"
				placeholder="Enter your password"
				value={loginData.password}
				onChange={handleLoginChange}
			/>
			<div className="form__actions">
				<div className="action">
					<LinkBtn path="/forget-password" label="نسيت كلمة المرور؟" />
				</div>
				<div className="action">
					<span>ليس لديك حساب؟</span>
					<LinkBtn path="/register" label=" إنشاء حساب" />
				</div>
			</div>
			<Button
				type="submit"
				label={login.isPending ? "جاري الدخول..." : "تسجيل الدخول"}
				disabled={login.isPending}
				className="btn__primary"
			/>
		</Form>
	);
};
