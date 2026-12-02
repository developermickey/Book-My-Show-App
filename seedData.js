require("dotenv").config();

const mongoose = require("mongoose");

const User = require("./models/user.model");
const Movie = require("./models/movie.model");
const Theatre = require("./models/theatre.model");

const seedData = async () => {
  try {
    // Connect to MongoDB default connection
    await mongoose.connect(process.env.MONGO_URL);

    console.log("Connected to MongoDB successfully");

    // Clear existing data
    await User.deleteMany({});
    await Movie.deleteMany({});
    await Theatre.deleteMany({});

    console.log("Cleared existing data");

    // Create partner user
    const partner = await User.create({
      name: "Rajesh Kumar",
      email: "rajesh@example.com",
      password: "password123",
      role: "partner",
    });

    const user = await User.create({
      name: "Rajesh Kumar",
      email: "rajesh1@example.com",
      password: "password123",
      role: "user",
    });

    console.log("Created Partner:", partner.name);
    console.log("Created User:", user.name);

    // Create movie
    const movie = await Movie.create({
      title: "Inception",
      description:
        "A thief who steals corporate secrets through dream-sharing technology.",
      genre: "Sci-Fi",
      language: "English",
      releaseDate: new Date("2010-07-16"),
      rating: 8.8,
      poster: "https://example.com/inception.jpg",
    });

    console.log("Created movie:", movie.title);

    // Create theatre
    const theatre = await Theatre.create({
      name: "PVR Phoenix",
      address: "Phoenix Mall, Lower Parel, Mumbai",
      phone: "9876543210",
      email: "pvr.phoenix@example.com",
      owner: partner._id,
    });

    console.log("Created theatre:", theatre.name);

    console.log(
      "Owner matches partner:",
      theatre.owner.toString() === partner._id.toString(),
    );

    console.log("\nSeed data created successfully!");
  } catch (err) {
    console.error("Error seeding data:", err);

    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
};

seedData();
