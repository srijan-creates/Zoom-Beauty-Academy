const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcrypt");
const connectDb = require("./config/connectDb");

// Models
const User = require("./models/authSchema");
const Course = require("./models/courseSchema");
const Services = require("./models/servicesSchema");
const Blog = require("./models/blogSchema");
const Gallery = require("./models/gallerySchema");

dotenv.config();

const sampleCourses = [
    {
        title: "Advanced Cosmetology Masterclass",
        price: 150000,
        numberOfSessions: "40 Sessions",
        period: "6 Months",
        imageURL: "https://images.unsplash.com/photo-1596704017254-9b121068fb31?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Professional Makeup Artistry",
        price: 85000,
        numberOfSessions: "25 Sessions",
        period: "3 Months",
        imageURL: "https://images.unsplash.com/photo-1487412947132-23c53f95413c?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Nail Art & Extensions Diploma",
        price: 45000,
        numberOfSessions: "15 Sessions",
        period: "6 Weeks",
        imageURL: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&q=80&w=800",
    },
    {
        title: "Hair Styling & Treatment Pro",
        price: 95000,
        numberOfSessions: "30 Sessions",
        period: "4 Months",
        imageURL: "https://images.unsplash.com/photo-1560869713-7d0a29430803?auto=format&fit=crop&q=80&w=800",
    }
];

const sampleServices = [
    {
        name: "Bridal Makeup Package",
        price: 25000,
        desc: "Complete luxury bridal makeover including airbrush makeup, hair styling, and drape styling. We use premium international brands like MAC, Huda Beauty, and Bobbi Brown.",
        imageURL: "https://images.unsplash.com/photo-1457972729786-0411a3b2b626?auto=format&fit=crop&q=80&w=800",
        imageId: "seed-bridal"
    },
    {
        name: "HydraFacial Deluxe",
        price: 8000,
        desc: "Deep cleansing, exfoliating, and hydrating facial treatment using patented technology to uncover a new layer of skin with a gentle exfoliation and relaxing resurfacing.",
        imageURL: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&q=80&w=800",
        imageId: "seed-facial"
    },
    {
        name: "Keratin Hair Treatment",
        price: 12000,
        desc: "Seamless blend of protein and moisture to smooth frizzy hair, add shine, and reduce styling time. Long-lasting results for up to 4 months.",
        imageURL: "https://images.unsplash.com/photo-1562322140-8baeececf3df?auto=format&fit=crop&q=80&w=800",
        imageId: "seed-keratin"
    },
    {
        name: "Gel Nail Extensions",
        price: 3500,
        desc: "High-quality gel extensions with customized nail art. Durable, glossy, and natural-looking finish that lasts for weeks.",
        imageURL: "https://images.unsplash.com/photo-1632345031435-8727f6897d52?auto=format&fit=crop&q=80&w=800",
        imageId: "seed-nails"
    }
];

const sampleBlogs = [
    {
        title: "Top 5 Makeup Trends for 2025",
        description: "Discover the hottest makeup looks dominating the runway this season, from glass skin to graphic liners.",
        innerText: `The beauty world is ever-evolving, and 2025 is shaping up to be a year of bold expression mixed with minimalistic skincare-first approaches.

1. **Glass Skin 2.0**: It's no longer just about looking wet; it's about looking hyper-hydrated from within. Focus on serums and liquid highlighters.
2. **Graphic Liner**: Say goodbye to the classic cat-eye. We're seeing floating creases, neon geometrical shapes, and negative space liners.
3. **Blurred Lips**: The harsh lip line is out. Soft, diffused edges that give a "just kissed" look are in style, often achieved with lip stains and finger-blotting.
4. **Bleached Brows**: A controversial trend that's hit the mainstream. It changes the entire architecture of the face.
5. **Sustainable Beauty**: More than a visual trend, eco-conscious packaging and clean formulas are now non-negotiable for the modern consumer.

Join our Masterclass to learn how to recreate these looks professionally!`,
        image: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=800",
        imageUrl: "seed-blog-1"
    },
    {
        title: "Skincare Myths Debunked: What Really Works?",
        description: "We consulted with top dermatologists to separate fact from fiction in your daily skincare routine.",
        innerText: `There's so much noise in the skincare industry. Let's clear up some common misconceptions.

**Myth 1: You don't need sunscreen indoors.**
Fact: UV rays penetrate windows. Blue light from screens can also cause pigmentation. Wear SPF daily!

**Myth 2: Oily skin doesn't need moisturizer.**
Fact: Skipping moisturizer can actually make your skin produce *more* oil to compensate for dehydration. Look for gel-based, non-comedogenic options.

**Myth 3: Natural ingredients are always better.**
Fact: Poison ivy is natural, but you wouldn't put it on your face. Lab-engineered ingredients are often more stable, effective, and sustainable than their natural counterparts.

**Myth 4: Pores can open and close.**
Fact: Pores do not have muscles. You can minimize their *appearance* by keeping them clean, but you cannot physically change their size.`,
        image: "https://images.unsplash.com/photo-1556228720-1987594a8763?auto=format&fit=crop&q=80&w=800",
        imageUrl: "seed-blog-2"
    },
    {
        title: "The Art of Bridal Consultation",
        description: "How to communicate effectively with brides to deliver their dream wedding look without stress.",
        innerText: `A successful bridal makeup service starts long before the brush touches the face. It begins with the consultation.

**Listen Activey**: Ask about the dress, the venue, the lighting, and her personal comfort zone.
**Trial Run**: Never skip the trial. It's the safety net for both you and the bride.
**Contract Clarity**: Be clear about pricing, travel fees, and cancellation policies to avoid awkward conversations later.
**energy Management**: On the big day, you are not just the makeup artist; you are the calming presence in a chaotic room.

Our Academy covers client management modules in all advanced courses.`,
        image: "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800",
        imageUrl: "seed-blog-3"
    }
];

const seedData = async () => {
    try {
        await connectDb();
        console.log("Connected to database...");

        // 1. Create Default Admin if not exists
        const adminEmail = "admin@zoombeauty.com";
        let adminUser = await User.findOne({ email: adminEmail });

        if (!adminUser) {
            const hashedPassword = await bcrypt.hash("admin123", 12);
            adminUser = await User.create({
                name: "Zoom Admin",
                email: adminEmail,
                password: hashedPassword,
                phone: "9800000000",
                role: "admin",
                isVerified: true
            });
            console.log("Created default admin user: admin@zoombeauty.com / admin123");
        } else {
            console.log("Admin user already exists");
        }

        // 2. Clear & Seed Courses
        await Course.deleteMany({});
        await Course.insertMany(sampleCourses);
        console.log(`Seeded ${sampleCourses.length} courses`);

        // 3. Clear & Seed Services
        await Services.deleteMany({});
        const servicesWithUser = sampleServices.map(s => ({ ...s, userId: adminUser._id }));
        await Services.insertMany(servicesWithUser);
        console.log(`Seeded ${sampleServices.length} services`);

        // 4. Clear & Seed Blogs
        await Blog.deleteMany({});
        const blogsWithUser = sampleBlogs.map(b => ({ ...b, userId: adminUser._id }));
        await Blog.insertMany(blogsWithUser);
        console.log(`Seeded ${sampleBlogs.length} blogs`);

        // 5. Seed Gallery (Optional)
        await Gallery.deleteMany({});
        // Add some sample gallery items if needed

        console.log("Database seeded successfully!");
        process.exit(0);

    } catch (error) {
        console.error("Error seeding database:", error);
        process.exit(1);
    }
};

seedData();
