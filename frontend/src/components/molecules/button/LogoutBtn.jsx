import { Button, Status } from "@/components/atoms";
import { useAuth } from "@/hooks/useAuth";
export const LogoutBtn = () => {
	const { logout } = useAuth();

	const handleLogout = () => {
		logout.mutate(null, {
			onSuccess: () => {
				window.location.href = "/login";
			},
		});
	};

	return (
		<>
			{logout.isError && (
				<Status msg={logout.error.message} className="error position" />
			)}
			{logout.isPending && (
				<Status msg="جاري تسجيل الخروج..." className="success position" />
			)}
			<Button
				className="btn__secondary logout"
				label="تسجيل الخروج"
				onAction={handleLogout}
			/>
		</>
	);
};
