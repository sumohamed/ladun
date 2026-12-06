import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./config/db.js";

const PORT = process.env.PORT || 5000;

// connectDB().then(() => {
// 	app.listen(PORT, () => console.log(`Server on port ${PORT}`));
// });

// import { connectDB } from "./config/db.js";

// قبل app.use("/api/...") مباشرة
app.use(async (req, res, next) => {
	try {
		await connectDB();
		next();
	} catch (err) {
		next(err);
	}
});
