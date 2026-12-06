export const Status = ({ className = "", msg }) => {
	return (
		<div className={`status ${className}`}>
			<span className="star">*</span>
			<span className="text">{msg}</span>
		</div>
	);
};
