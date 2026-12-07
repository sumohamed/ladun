import { useState } from "react";
import {
	Form,
	Input,
	Label,
	Button,
	LinkBtn,
	Status,
} from "@/components/atoms";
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
		<div data-style="small" className="container form-container login">
			<Form formRole="login" formAction={handleSubmit}>
				<legend className="form__legend">تسجيل الدخول</legend>
				<div className="form__fields">
					<Label htmlFor="email">البريد الإلكتروني</Label>
					<Input
						id="email"
						type="email"
						name="email"
						placeholder="البريد الإلكتروني"
						value={loginData.email}
						onChange={handleLoginChange}
					/>
					<Label htmlFor="password">كلمة السر</Label>
					<Input
						id="password"
						type="password"
						name="password"
						placeholder="كلمة المرور"
						value={loginData.password}
						onChange={handleLoginChange}
					/>

					{login.isError && (
						<Status msg={login.error.message} className="error" />
					)}
				</div>
				<div className="form__actions">
					<LinkBtn
						className="forget-password"
						path="/forget-password"
						label="نسيت كلمة المرور؟"
					/>
					<div className="register-link">
						<span>ليس لديك حساب؟</span>
						<LinkBtn
							className="register"
							path="/register"
							label=" إنشاء حساب"
						/>
					</div>
					<Button
						type="submit"
						label={login.isPending ? "جاري الدخول..." : "تسجيل الدخول"}
						disabled={login.isPending}
						className="btn__primary btn-login"
					/>
				</div>
			</Form>
			<div className="image"></div>
		</div>
	);
};
