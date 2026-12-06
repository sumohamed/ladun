import { useQuery } from "@tanstack/react-query";
import { getMeApi } from "../api/auth";

export const useUser = () => {
	const { data } = useQuery({
		queryKey: ["me"],
		queryFn: getMeApi,
		retry: false,
	});
	return data;
};
