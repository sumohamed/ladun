export const HeroSvg = () => {
	return (
		<div className="hero-graphic">
			<svg
				viewBox="0 0 200 200"
				xmlns="http://www.w3.org/2000/svg"
				className="botanical-svg"
			>
				<path
					d="M100 180 Q100 110 130 60 Q150 30 170 20 Q150 50 120 100 Q100 140 100 180 Z"
					fill="none"
					stroke="var(--accent)"
					strokeWidth="2"
				/>
				<path
					d="M100 180 Q100 110 70 60 Q50 30 30 20 Q50 50 80 100 Q100 140 100 180 Z"
					fill="none"
					stroke="var(--accent)"
					strokeWidth="2"
				/>
				<line
					x1="100"
					y1="180"
					x2="100"
					y2="100"
					stroke="var(--accent)"
					strokeWidth="2.5"
				/>

				<circle
					cx="50"
					cy="50"
					r="3"
					fill="var(--accent)"
					className="sparkle-1"
				/>
				<circle
					cx="150"
					cy="80"
					r="2"
					fill="var(--accent)"
					className="sparkle-2"
				/>
				<circle
					cx="130"
					cy="30"
					r="2.5"
					fill="var(--accent)"
					className="sparkle-3"
				/>
				<circle
					cx="70"
					cy="130"
					r="2"
					fill="var(--accent)"
					className="sparkle-1"
				/>
			</svg>
		</div>
	);
};
