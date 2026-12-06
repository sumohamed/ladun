import { Button } from "@/components/atoms";
import { useAuth } from "@/hooks/useAuth";
export const LogoutBtn = () => {
	const { logout } = useAuth();

	const handleLogout = () => {
		logout.mutate(null, {
			onSuccess: () => {
				alert("تم تسجيل الخروج بنجاح");
				window.location.href = "/login";
			},
			onError: (err) => alert(err.message),
		});
	};

	return (
		<Button
			className="btn__secondary logout"
			label="تسجيل الخروج"
			onAction={handleLogout}
		/>
	);
};
