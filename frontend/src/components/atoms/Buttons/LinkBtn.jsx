export const LinkBtn = ({ className, label, path }) => {
	return (
		<a className={`btn btn__secondary ${className}`} href={path}>
			{label}
		</a>
	);
};
