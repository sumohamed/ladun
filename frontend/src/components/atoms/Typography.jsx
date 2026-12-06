export const Typography = ({
	variant = "p",
	children,
	sectionId,
	className,
}) => {
	switch (variant) {
		case "h1":
			return <h1 className={className || ""}>{children}</h1>;
		case "h2":
			return (
				<h2 className={className || ""} id={sectionId}>
					{children}
				</h2>
			);
		case "h3":
			return <h3 className={className || ""}>{children}</h3>;
		case "h4":
			return <h4 className={className || ""}>{children}</h4>;
		case "h5":
			return <h5 className={className || ""}>{children}</h5>;
		default:
			return <p className={className || ""}>{children}</p>;
	}
};
