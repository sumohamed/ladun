import { useState, useEffect, useRef } from "react";

export const useNavbar = () => {
	const [isOpen, setIsOpen] = useState(false);
	const navRef = useRef(null);

	const handleToggleNav = () => setIsOpen((prev) => !prev);
	const closeNav = () => setIsOpen(false);

	useEffect(() => {
		const handleResize = () => {
			if (window.innerWidth > 768 && isOpen) setIsOpen(false);
		};

		const handleClickOutside = (event) => {
			if (
				isOpen &&
				navRef.current &&
				!navRef.current.contains(event.target)
			) {
				setIsOpen(false);
			}
		};

		window.addEventListener("resize", handleResize);
		document.addEventListener("mousedown", handleClickOutside);

		return () => {
			window.removeEventListener("resize", handleResize);
			document.removeEventListener("mousedown", handleClickOutside);
		};
	}, [isOpen]);

	return { isOpen, handleToggleNav, closeNav, navRef };
};
