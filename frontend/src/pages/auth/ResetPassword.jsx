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
import { useNavigate, useParams } from "react-router";

export const ResetPassword = () => {
	const { resetPassword } = useAuth();
	const navigate = useNavigate();
	const { token } = useParams();
	const [localError, setLocalError] = useState("");
	const [resetData, setResetData] = useState({
		password: "",
		confirmPassword: "",
	});

	const handleSubmit = (e) => {
		e.preventDefault();
		if (resetData.password !== resetData.confirmPassword) {
			setLocalError("كلمة المرور غير متطابقة");
			return;
		}
		setLocalError("");
		resetPassword.mutate(
			{ token, password: resetData.password },
			{
				onSuccess: () => {
					setResetData({ password: "", confirmPassword: "" });
					setTimeout(() => navigate("/login"), 1500);
				},
			},
		);
	};

	const handleResetChange = (e) => {
		const { name, value } = e.target;
		setResetData((prevData) => ({
			...prevData,
			[name]: value,
		}));
	};

	return (
		<div
			data-style="small"
			className="container form-container reset-password"
		>
			<Form formRole="reset" formAction={handleSubmit}>
				<legend className="form__legend">إعادة تعيين كلمة المرور</legend>
				<div className="form__fields">
					<Label htmlFor="password">كلمة المرور </Label>
					<Input
						id="password"
						type="password"
						name="password"
						placeholder="كلمة المرور"
						value={resetData.password}
						onChange={handleResetChange}
					/>
					<Label htmlFor="confirmPassword">إعادة كلمة المرور</Label>
					<Input
						id="confirmPassword"
						type="password"
						name="confirmPassword"
						placeholder="إعادة كلمة المرور"
						value={resetData.confirmPassword}
						onChange={handleResetChange}
					/>
					{resetPassword.isError || localError ? (
						<Status
							msg={resetPassword.error.message || localError}
							className="error"
						/>
					) : null}

					{resetPassword.isSuccess && (
						<Status
							msg={
								resetPassword.data.message ||
								"تم إعادة تعيين كلمة المرور"
							}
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
							resetPassword.isPending
								? "جاري إعادة تعيين كلمة المرور..."
								: "إعادة تعيين كلمة المرور"
						}
						disabled={resetPassword.isPending}
						className="btn__primary btn-register"
					/>
				</div>
			</Form>
			<div className="image"></div>
		</div>
	);
};
