export const List = ({ data, Element, className = "", elementProps = {} }) => (
	<ul className={className}>
		{data.map((item) => (
			<li key={item.id}>
				<Element {...item} {...elementProps} />
			</li>
		))}
	</ul>
);
