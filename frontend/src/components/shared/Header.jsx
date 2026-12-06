import { useBreakpoint, useNavbar } from "@/hooks";
import { useState } from "react";
import {
	HeaderUserActions,
	Navbar,
	SearchBar,
	LoggedinUserActions,
} from "@/components/organisms";
import { Logo } from "@/components/shared";
import {
	LoginBtn,
	ThemeBtn,
	CartBtn,
	NavToggler,
} from "@/components/molecules";
import { useUser } from "@/hooks/useUser";

export const Header = () => {
	const user = useUser();
	const isDesktop = useBreakpoint("medium", "up");
	const isMobile = useBreakpoint("medium", "down");
	const { navRef, isOpen, handleToggleNav, closeNav } = useNavbar();
	const [searchOpen, setSearchOpen] = useState(false);

	const toggleSearch = () => {
		setSearchOpen((o) => !o);
		closeNav();
	};

	return (
		<header className="header" ref={navRef}>
			<div className="header__top">
				<div className="container">
					<SearchBar isActive={searchOpen} onToggle={toggleSearch} />
					<Logo />
					<HeaderUserActions>
						{isDesktop &&
							(user ? (
								<LoggedinUserActions user={user} />
							) : (
								<LoginBtn />
							))}
						<CartBtn />
						{isDesktop && <ThemeBtn />}
						<NavToggler
							isOpen={isOpen}
							handleToggleNav={handleToggleNav}
						/>
					</HeaderUserActions>
				</div>
			</div>
			<div className={`header__bottom ${isOpen ? "open" : ""}`}>
				<div className="container">
					<nav className="navbar">
						{isMobile &&
							(user ? (
								<LoggedinUserActions user={user} />
							) : (
								<LoginBtn />
							))}
						<Navbar closeNav={closeNav} />
						{isMobile && <ThemeBtn />}
					</nav>
				</div>
			</div>
		</header>
	);
};
