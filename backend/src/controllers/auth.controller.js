import User from "../models/User.js";
import { generateToken } from "../utils/generateToken.js";
import { sendEmail } from "../utils/sendEmail.js";
import crypto from "crypto";

export const register = async (req, res) => {
	const { username, email, password } = req.body;

	if (!username || !email || !password) {
		return res.status(400).json({ message: "جميع الحقول مطلوبة" });
	}

	if (await User.exists({ email: email.toLowerCase().trim() })) {
		return res
			.status(409)
			.json({ message: "البريد الالكتروني مسجّل بالفعل" });
	}

	if (await User.exists({ username })) {
		return res.status(409).json({ message: "اسم المستخدم مستخدم بالفعل" });
	}

	const user = await User.create({ username, email, password });
	res.status(201).json({ user });
};

export const login = async (req, res) => {
	const { email, password } = req.body;

	if (!email || !password) {
		return res.status(400).json({ message: "جميع الحقول مطلوبة" });
	}

	const user = await User.findOne({ email }).select("+password");
	if (!user || !(await user.comparePassword(password))) {
		return res
			.status(401)
			.json({ message: "خطأ في البريد الالكتروني او كلمة السر " });
	}

	const token = generateToken(user._id);

	res.cookie("jwt", token, {
		httpOnly: true,
		secure: false,
		sameSite: "lax",
		maxAge: 7 * 24 * 60 * 60 * 1000,
	});

	user.password = undefined;
	res.status(200).json({ user });
};

export const logout = async (req, res) => {
	res.clearCookie("jwt");
	res.status(200).json({ message: "تم تسجيل الخروج" });
};

export const forgetPassword = async (req, res) => {
	const email = req.body.email?.toLowerCase().trim();

	if (!email) {
		return res.status(400).json({ message: "البريد الإلكتروني مطلوب" });
	}

	const user = await User.findOne({ email });

	const successMessage =
		"لو البريد مسجّل، ستصلك رسالة لإعادة تعيين كلمة المرور";
	if (!user) {
		return res.status(200).json({ message: successMessage });
	}

	const resetToken = user.createPasswordResetToken();
	await user.save({ validateBeforeSave: false });

	const resetUrl = `${process.env.CLIENT_URL}/reset-password/${resetToken}`;

	try {
		await sendEmail({
			to: user.email,
			subject: "إعادة تعيين كلمة المرور",
			text: `اضغط على اللينك لإعادة تعيين كلمة المرور (صالح 15 دقيقة):\n${resetUrl}`,
		});
	} catch (err) {
		user.passwordResetToken = undefined;
		user.passwordResetExpires = undefined;
		await user.save({ validateBeforeSave: false });
		return res.status(500).json({ message: "فشل إرسال الإيميل، حاولي تاني" });
	}

	res.status(200).json({ message: successMessage });
};

export const resetPassword = async (req, res) => {
	const { password } = req.body;

	if (!password || password.length < 6) {
		return res
			.status(400)
			.json({ message: "كلمة المرور مطلوبة (6 حروف على الأقل)" });
	}

	const hashedToken = crypto
		.createHash("sha256")
		.update(req.params.token)
		.digest("hex");

	const user = await User.findOne({
		passwordResetToken: hashedToken,
		passwordResetExpires: { $gt: Date.now() },
	});

	if (!user) {
		return res.status(400).json({ message: "اللينك غلط أو منتهي" });
	}

	user.password = password;
	user.passwordResetToken = undefined;
	user.passwordResetExpires = undefined;
	await user.save();

	res.status(200).json({ message: "تم تغيير كلمة المرور، سجّلي دخول" });
};

export const getUserProfile = (req, res) => {
	res.status(200).json({ user: req.user });
};

export const getAllUsers = async (req, res) => {
	const users = await User.find();
	res.status(200).json({ users });
};
