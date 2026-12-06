import { useState, useEffect, useRef } from "react";
import { testImgs } from "@/assets/images";
import { LinkBtn } from "@/components/atoms";
import { LogoutBtn } from "@/components/molecules";

export const LoggedinUserActions = ({ user }) => {
	const [isDropdownOpen, setIsDropdownOpen] = useState(false);
	const userRef = useRef(null);

	useEffect(() => {
		if (!isDropdownOpen) return;

		const handleClickOutside = (e) => {
			if (userRef.current && !userRef.current.contains(e.target)) {
				setIsDropdownOpen(false);
			}
		};

		const handleEscape = (e) => {
			if (e.key === "Escape") {
				setIsDropdownOpen(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		document.addEventListener("keydown", handleEscape);

		return () => {
			document.removeEventListener("mousedown", handleClickOutside);
			document.removeEventListener("keydown", handleEscape);
		};
	}, [isDropdownOpen]);

	return (
		<div className="user" ref={userRef}>
			<div className="user__info">
				<button
					type="button"
					className="user__info--image"
					onClick={() => setIsDropdownOpen((prev) => !prev)}
					aria-expanded={isDropdownOpen}
					aria-label="قائمة المستخدم"
				>
					<img src={user?.avatar || testImgs.user} alt="صورة المستخدم" />
				</button>
			</div>

			<div className={`user__actions ${isDropdownOpen ? "open" : ""}`}>
				<LinkBtn
					path="/profile"
					className="profile-link"
					label="الصفحة الشخصية"
				/>
				<LogoutBtn />
			</div>
		</div>
	);
};
