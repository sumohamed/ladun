import { useState, useEffect } from "react";

function createMediaQuery(size, direction) {
	if (typeof window === "undefined") return null;

	const rawValue = getComputedStyle(document.documentElement)
		.getPropertyValue(`--bp-${size}`)
		.trim();

	if (!rawValue) return null;

	if (direction === "down") {
		const numericValue = parseFloat(rawValue);
		return window.matchMedia(`(max-width: ${numericValue - 0.02}em)`);
	}

	return window.matchMedia(`(min-width: ${rawValue})`);
}

export function useBreakpoint(size, direction = "up") {
	const [matches, setMatches] = useState(() => {
		const mq = createMediaQuery(size, direction);
		return mq ? mq.matches : false;
	});

	useEffect(() => {
		const mq = createMediaQuery(size, direction);
		if (!mq) return;

		const handler = (e) => setMatches(e.matches);

		if (mq.matches !== matches) {
			queueMicrotask(() => setMatches(mq.matches));
		}

		mq.addEventListener("change", handler);
		return () => mq.removeEventListener("change", handler);
	}, [size, direction, matches]);

	return matches;
}
