// forgot password
export const forgotPassword = async (req, res) => {
	const user = await User.findOne({ email: req.body.email });

	// نفس الرد دايماً عشان محدش يعرف الإيميل موجود ولا لأ
	if (!user) {
		return res.json({ message: "لو الإيميل موجود هتوصلك رسالة" });
	}

	const token = user.createPasswordResetToken();
	await user.save({ validateBeforeSave: false });

	const url = `${process.env.CLIENT_URL}/reset-password/${token}`;
	try {
		await sendEmail({
			to: user.email,
			subject: "إعادة تعيين الباسورد",
			text: url,
		});
	} catch (err) {
		user.passwordResetToken = undefined;
		user.passwordResetExpires = undefined;
		await user.save({ validateBeforeSave: false });
		return res.status(500).json({ message: "فشل إرسال الإيميل" });
	}

	res.json({ message: "لو الإيميل موجود هتوصلك رسالة" });
};

// reset password
export const resetPassword = async (req, res) => {
	const hashed = crypto
		.createHash("sha256")
		.update(req.params.token)
		.digest("hex");

	const user = await User.findOne({
		passwordResetToken: hashed,
		passwordResetExpires: { $gt: Date.now() },
	}).select("+password");

	if (!user) return res.status(400).json({ message: "التوكن غلط أو منتهي" });

	user.password = req.body.password; // الـ hook هيشفره
	user.passwordResetToken = undefined;
	user.passwordResetExpires = undefined;
	await user.save();

	res.json({ message: "تم تغيير الباسورد" });
};

// change password (لازم يكون مسجل دخول)
export const changePassword = async (req, res) => {
	const user = await User.findById(req.user.id).select("+password");

	if (!(await user.comparePassword(req.body.currentPassword))) {
		return res.status(401).json({ message: "الباسورد الحالي غلط" });
	}

	user.password = req.body.newPassword;
	await user.save();

	res.json({ message: "تم تغيير الباسورد" });
};
