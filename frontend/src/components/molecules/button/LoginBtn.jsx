import { Button } from "@/components/atoms";
import { useNavigate } from "react-router";

export const LoginBtn = () => {
	const navigate = useNavigate();
	return (
		<Button
			className="btn__primary login"
			label="تسجيل الدخول"
			onAction={() => navigate("/login")}
		/>
	);
};
