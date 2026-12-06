import { RouterProvider } from "react-router";
import { appRoutes } from "./routes";
import { useDocumentMeta } from "@/hooks";

const App = () => {
	useDocumentMeta({
		title: "LADUN | لدن للعطور",
	});

	return <RouterProvider router={appRoutes} />;
};

export default App;
