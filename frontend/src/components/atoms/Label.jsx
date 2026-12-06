export const Label = ({ label, ledBy, isReadOnly = true }) => {
	return (
		<label htmlFor={ledBy} className={isReadOnly ? "sr-only" : "label"}>
			{label}
		</label>
	);
};
