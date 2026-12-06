import mongoose from "mongoose";

export const connectDB = async () => {
	if (mongoose.connection.readyState >= 1) return;
	try {
		await mongoose.connect(process.env.MONGO_URI, {
			serverSelectionTimeoutMS: 8000,
		});
		console.log("DB connected");
	} catch (err) {
		console.error("DB ERROR:", err.message);
		throw err;
	}
};
