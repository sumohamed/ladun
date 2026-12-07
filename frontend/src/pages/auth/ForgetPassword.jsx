import { useState } from "react";
import { Form, Input, Label, Button, Status } from "@/components/atoms";
import { useAuth } from "@/hooks/useAuth";
import { useNavigate } from "react-router";

export const ForgetPassword = () => {
	const { forgotPassword } = useAuth();
	const navigate = useNavigate();
	const [forgetData, setForgetData] = useState({
		email: "",
	});

	const handleForgetDataChange = (e) => {
		const { name, value } = e.target;
		setForgetData((prev) => ({
			...prev,
			[name]: value,
		}));
	};

	const handleForgetPassword = async (e) => {
		e.preventDefault();
		forgotPassword.mutate(
			{ email: forgetData.email },
			{
				onSuccess: () => {
					setForgetData({ email: "" });
					navigate("/reset-password");
				},
			},
		);
	};

	return (
		<div
			data-style="small"
			className="container form-container forgot-password"
		>
			<Form formRole="forget-password" onSubmit={handleForgetPassword}>
				<legend className="form__legend">استعادة كلمة المرور</legend>
				<div className="form__fields">
					<Label htmlFor="email">البريد الإلكتروني</Label>
					<Input
						id="email"
						type="email"
						name="email"
						placeholder="البريد الإلكتروني"
						value={forgetData.email}
						onChange={handleForgetDataChange}
					/>
					{forgotPassword.isError && (
						<Status
							msg={forgotPassword.error.message}
							className="error"
						/>
					)}
					{forgotPassword.isSuccess && (
						<Status
							msg={
								forgotPassword.data.message ||
								"تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني"
							}
							className="success"
						/>
					)}
				</div>
				<Button
					type="submit"
					label="استعادة كلمة المرور"
					className="btn__primary forget-btn"
				/>
			</Form>
		</div>
	);
};
