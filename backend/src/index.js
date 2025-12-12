const express = require("express");

const app = express();

app.use(express.json());

require("dotenv").config();

const cors = require("cors");
app.use(cors());

const PORT = process.env.PORT;

const connectDb = require("./config/connectDb");

const authRoute = require("./routes/authRoute");
const blogRoute = require("./routes/blogRoute");
const galleryRoute = require("./routes/galleryRoute");
const bookingRoute = require("./routes/bookingRoute");
const courseRoute = require("./routes/courseRoute");
const servicesRoute = require("./routes/servicesRoute");
const enrollmentRoute = require("./routes/enrollmentRoute");

app.use("/api/auth", authRoute);
app.use("/api/blog", blogRoute);
app.use("/api/gallery", galleryRoute);
app.use("/api/booking", bookingRoute);
app.use("/api/course", courseRoute);
app.use("/api/services", servicesRoute);
app.use("/api/enrollment", enrollmentRoute);

app.listen(PORT, () => {
    console.log(`Server started on ${PORT}`);
    connectDb();
})