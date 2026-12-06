import User from "../models/User.js";
import jwt from "jsonwebtoken";

export const protect = async (req, res, next) => {
	const token = req.cookies.jwt;
	if (!token) return res.status(401).json({ message: "سجّلي دخول" });

	let decoded;
	try {
		decoded = jwt.verify(token, process.env.JWT_SECRET);
	} catch (err) {
		console.log("JWT ERROR:", err.message);
		return res.status(401).json({ message: "التوكن غلط أو منتهي" });
	}

	const user = await User.findById(decoded.id);
	if (!user || user.isBanned) {
		return res.status(401).json({ message: "غير مصرح" });
	}

	req.user = user;
	next();
};

export const adminOnly = (req, res, next) => {
	if (req.user?.role !== "admin") {
		return res.status(403).json({ message: "غير مصرّح لك بهذا الإجراء" });
	}
	next();
};
