export const PyramidSvg = ({ topNote, heartNote, baseNote }) => {
	return (
		<svg viewBox="0 0 400 350" className="pyramid-svg">
			{/* 1. قمة الهرم (Top Notes) */}
			<polygon
				points="200,20 265,130 135,130"
				className="top"
				strokeWidth="1.5"
			/>
			<text
				x="200"
				y="90"
				textAnchor="middle"
				dominantBaseline="middle"
				className="text"
				textLength="19%"
				lengthAdjust="spacingAndGlyphs"
			>
				{topNote}
			</text>

			{/* 2. قلب العطر (Heart Notes) */}
			<polygon
				points="132,136 268,136 323,230 77,230"
				className="heart"
				strokeWidth="1.5"
			/>
			<text
				x="200"
				y="190"
				textAnchor="middle"
				dominantBaseline="middle"
				className="text"
			>
				{heartNote}
			</text>

			{/* 3. قاعدة العطر (Base Notes) */}
			<polygon
				points="73,236 327,236 382,330 18,330"
				className="bottom"
				strokeWidth="1.5"
			/>
			<text
				x="200"
				y="290"
				textAnchor="middle"
				dominantBaseline="middle"
				className="text"
			>
				{baseNote}
			</text>
		</svg>
	);
};
