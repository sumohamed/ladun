import { Outlet } from "react-router";
import { Header, Footer } from "@/components/shared";

export const MainLayout = () => {
	return (
		<>
			<Header />
			<main>
				<Outlet />
			</main>
			<Footer />
		</>
	);
};
