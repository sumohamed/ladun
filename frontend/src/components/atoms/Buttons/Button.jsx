export const Button = ({
	className,
	label,
	onAction,
	type = "button",
	disabled = false,
}) => {
	return (
		<button
			type={type}
			className={`btn ${className}`}
			onClick={onAction}
			disabled={disabled}
		>
			{label}
		</button>
	);
};
