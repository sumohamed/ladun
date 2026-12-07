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

export const RegisterPage = () => {
	const { register } = useAuth();
	const navigate = useNavigate();

	const [registerData, setRegisterData] = useState({
		email: "",
		password: "",
	});

	const handleRegisterChange = (e) => {
		const { name, value } = e.target;
		setRegisterData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		register.mutate(registerData, {
			onSuccess: () => {
				setRegisterData({ username: "", email: "", password: "" });
				setTimeout(() => navigate("/login"), 1500);
			},
		});
	};

	return (
		<div data-style="small" className="container form-container register">
			<Form formRole="register" formAction={handleSubmit}>
				<legend className="form__legend">إنشاء حساب</legend>
				<div className="form__fields">
					<Label htmlFor="username">اسم المستخدم</Label>
					<Input
						id="username"
						type="text"
						name="username"
						placeholder="اسم المستخدم"
						value={registerData.username}
						onChange={handleRegisterChange}
					/>
					<Label htmlFor="email">البريد الإلكتروني</Label>
					<Input
						id="email"
						type="email"
						name="email"
						placeholder="البريد الإلكتروني"
						value={registerData.email}
						onChange={handleRegisterChange}
					/>

					<Label htmlFor="password">كلمة السر</Label>
					<Input
						id="password"
						type="password"
						name="password"
						placeholder="كلمة المرور"
						value={registerData.password}
						onChange={handleRegisterChange}
					/>

					{register.isError && (
						<Status msg={register.error.message} className="error" />
					)}
					{register.isSuccess && (
						<Status
							msg={register.data.message || "تم إنشاء الحساب بنجاح"}
							className="success"
						/>
					)}
				</div>
				<div className="form__actions">
					<div className="register-link">
						<span> لديك حساب بالفعل</span>
						<LinkBtn
							className="register"
							path="/login"
							label=" تسجيل الدخول"
						/>
					</div>
					<Button
						type="submit"
						label={
							register.isPending ? "جاري الإنشاء..." : "إنشاء الحساب"
						}
						disabled={register.isPending}
						className="btn__primary btn-register"
					/>
				</div>
			</Form>
			<div className="image"></div>
		</div>
	);
};
