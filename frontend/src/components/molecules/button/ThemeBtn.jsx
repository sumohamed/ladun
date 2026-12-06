import { BtnIcon } from "@/components/atoms";
import { CiLight, CiDark } from "react-icons/ci";

import { useTheme } from "@/hooks";
export const ThemeBtn = () => {
	const { theme, toggleTheme } = useTheme();

	return (
		<BtnIcon
			title={theme === "dark" ? "لايت" : "دارك"}
			ariaLabel="تبديل الثيم"
			className="btn btn__theme"
			onAction={toggleTheme}
		>
			<div className="btn__theme--toggle">
				<CiLight className="icon" aria-hidden="true" focusable="false" />
				<CiDark className="icon" aria-hidden="true" focusable="false" />
				<div
					className={`btn__theme--thump ${theme === "dark" ? "right" : "left"}`}
				></div>
			</div>
		</BtnIcon>
	);
};
