import { Fragment } from "react";

export const ListCard = ({ data, children, className = "", ...props }) => (
	<div className={className} {...props}>
		{data.map((item) => (
			<Fragment key={item.id}>{children(item)}</Fragment>
		))}
	</div>
);
