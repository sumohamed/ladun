export const Form = ({ formRole, formAction, className, children }) => {
	return (
		<form
			className={`form ${className}`}
			role={formRole}
			onSubmit={formAction}
		>
			{children}
		</form>
	);
};
