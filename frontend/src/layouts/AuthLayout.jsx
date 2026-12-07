import { Outlet } from "react-router";
import { Header } from "@/components/shared";
export const AuthLayout = () => {
	return (
		<>
			<Header />
			<main className="auth">
				<Outlet />
			</main>
		</>
	);
};
