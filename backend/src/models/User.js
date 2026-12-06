import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import crypto from "crypto";

const addressSchema = new mongoose.Schema(
	{
		governorate: { type: String, trim: true },
		city: { type: String, trim: true },
		street: { type: String, trim: true },
		building: { type: String, trim: true },
		floor: { type: String, trim: true },
		apartment: { type: String, trim: true },
		landmark: { type: String, trim: true },
	},
	{ _id: false },
);

const userSchema = new mongoose.Schema(
	{
		// required at signup
		username: { type: String, required: true, unique: true, trim: true },
		email: {
			type: String,
			required: true,
			unique: true,
			lowercase: true,
			trim: true,
		},
		// select means don't return the password unless i asked specifically
		password: { type: String, required: true, minlength: 6, select: false },
		passwordResetToken: { type: String, select: false },
		passwordResetExpires: { type: Date, select: false },

		// optional until the first order
		fullName: { type: String, trim: true },
		phone: { type: String, trim: true },
		// default fn to prevent 2 users with one address
		address: { type: addressSchema, default: () => ({}) },

		// optional anytime
		avatar: {
			type: String,
			default:
				"https://res.cloudinary.com/dcnrnsa9g/image/upload/v1795968066/user_ijbsp8.png",
		},
		role: { type: String, enum: ["user", "admin"], default: "user" },
		isBanned: { type: Boolean, default: false },
	},
	{ timestamps: true },
);

// 1. bcrypt password
userSchema.pre("save", async function () {
	// if password is new or modified then bycrpt, if not return
	if (!this.isModified("password")) return;
	this.password = await bcrypt.hash(this.password, 12);
});

// 2. compare password when user login
userSchema.methods.comparePassword = function (candidate) {
	return bcrypt.compare(candidate, this.password);
};

// 3. create custom token that will be sent to user as email to verfiy that him who wants to change his password and send token to user email and save the bycrpted on in DB
userSchema.methods.createPasswordResetToken = function () {
	// create
	const token = crypto.randomBytes(32).toString("hex");
	// bycrpt
	this.passwordResetToken = crypto
		.createHash("sha256")
		.update(token)
		.digest("hex");
	this.passwordResetExpires = Date.now() + 15 * 60 * 1000; // reset token after 15 mins
	return token; // return token to send it
};

export default mongoose.model("User", userSchema);
