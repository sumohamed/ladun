import { navLinks } from "@/assets/data";

import { NavLink } from "react-router";

export const Navbar = ({ closeNav }) => {
	return (
		<ul className="navbar__menu">
			{navLinks.map((item) => {
				return (
					<li key={item.id}>
						<NavLink
							onClick={closeNav}
							to={item.path}
							className="navbar__menu--item"
						>
							{item.label}
						</NavLink>
					</li>
				);
			})}
		</ul>
	);
};
