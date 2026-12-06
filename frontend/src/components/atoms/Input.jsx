export const Input = ({ variant = "input", ...props }) => {
	switch (variant) {
		case "input":
			return <input className="input" {...props} />;
		case "textarea":
			return <textarea className="input" {...props}></textarea>;
		default:
			return null;
	}
};
