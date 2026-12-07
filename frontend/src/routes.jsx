import { createBrowserRouter } from "react-router";
import { AuthLayout, MainLayout } from "@/layouts";
import {
	LoginPage,
	RegisterPage,
	ForgetPassword,
	ResetPassword,
	HomePage,
	AboutPage,
	ContactPage,
	CollectionsPage,
	TrialCollectionPage,
	NotFound,
	UserProfilePage,
} from "@/pages";
export const appRoutes = createBrowserRouter([
	{
		element: <MainLayout />,
		children: [
			{ path: "/", element: <HomePage /> },
			{ path: "/about", element: <AboutPage /> },
			{ path: "/contact", element: <ContactPage /> },
			{ path: "/collection", element: <CollectionsPage /> },
			{ path: "/trial", element: <TrialCollectionPage /> },
			{ path: "/profile", element: <UserProfilePage /> },
		],
	},
	{
		element: <AuthLayout />,
		children: [
			{ path: "/login", element: <LoginPage /> },
			{ path: "/register", element: <RegisterPage /> },
			{ path: "/forget-password", element: <ForgetPassword /> },
			{ path: "/reset-password/:token", element: <ResetPassword /> },
		],
	},
	{
		path: "*",
		element: <NotFound />,
	},
]);
