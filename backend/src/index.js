const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Trust proxy (required for rate limiting behind proxies like Nginx/Load Balancers)
app.set("trust proxy", 1);

app.use(helmet());

app.use(express.json());

app.use(cors({
    origin: process.env.FROTEND_URL,
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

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