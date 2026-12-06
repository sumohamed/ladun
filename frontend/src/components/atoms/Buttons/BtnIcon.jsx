export const BtnIcon = ({
	ariaLabel,
	title,
	children,
	className,
	onAction,
}) => {
	return (
		<button
			type="button"
			aria-label={ariaLabel}
			title={title}
			className={`btn ${className}`}
			onClick={onAction}
		>
			{children}
		</button>
	);
};
