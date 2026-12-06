import { FiAlignJustify, FiX } from "react-icons/fi";
export const NavToggler = ({ isOpen, handleToggleNav }) => {
	return (
		<button
			className="btn__toggler"
			onClick={handleToggleNav}
			aria-label={isOpen ? "غلق القائمة" : "فتح القائمة"}
			title={isOpen ? "غلق القائمة" : "فتح القائمة"}
		>
			<span className="icon">
				{isOpen ? (
					<FiX className="icon" aria-hidden="true" />
				) : (
					<FiAlignJustify className="icon" aria-hidden="true" />
				)}
			</span>
		</button>
	);
};
