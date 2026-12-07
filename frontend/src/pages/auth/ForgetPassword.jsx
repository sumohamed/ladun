import { useState } from "react";
import { Form, Input, Label, Button, Status } from "@/components/atoms";
import { useAuth } from "@/hooks/useAuth";

export const ForgetPassword = () => {
	const { forgotPassword } = useAuth();
	const [forgetData, setForgetData] = useState({ email: "" });

	const handleForgetDataChange = (e) => {
		const { name, value } = e.target;
		setForgetData((prev) => ({ ...prev, [name]: value }));
	};

	const handleForgetPassword = (e) => {
		e.preventDefault();
		forgotPassword.mutate(
			{ email: forgetData.email },
			{ onSuccess: () => setForgetData({ email: "" }) },
		);
	};

	return (
		<div
			data-style="small"
			className="container form-container forgot-password"
		>
			<Form formRole="forget-password" formAction={handleForgetPassword}>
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
								forgotPassword.data?.message ||
								"تم إرسال رابط استعادة كلمة المرور إلى بريدك الإلكتروني"
							}
							className="success"
						/>
					)}
				</div>
				<Button
					type="submit"
					label={
						forgotPassword.isPending
							? "جاري الإرسال..."
							: "استعادة كلمة المرور"
					}
					disabled={forgotPassword.isPending}
					className="btn__primary forget-btn"
				/>
			</Form>
		</div>
	);
};
