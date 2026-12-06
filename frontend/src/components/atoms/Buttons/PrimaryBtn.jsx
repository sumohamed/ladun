export const PrimaryBtn = ({ className, label, onAction, type = "button" }) => {
	return (
		<button
			type={type}
			className={`btn btn__primary ${className}`}
			onClick={onAction}
		>
			{label}
		</button>
	);
};
