export const SecondaryBtn = ({
	className,
	label,
	onAction,
	type = "button",
}) => {
	return (
		<button
			type={type}
			className={`btn btn__secondary ${className}`}
			onClick={onAction}
		>
			{label}
		</button>
	);
};
