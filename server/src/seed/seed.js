require("dotenv").config();
const mongoose = require("mongoose");
const { connectDB } = require("../config/db");
const User = require("../models/User");
const CityInfo = require("../models/CityInfo");
const Service = require("../models/Service");
const Infrastructure = require("../models/Infrastructure");
const Issue = require("../models/Issue");
const Feedback = require("../models/Feedback");
const { categorizeText } = require("../utils/aiCategorize");

async function run() {
  await connectDB(process.env.MONGO_URI);

  await Promise.all([
    User.deleteMany({}),
    CityInfo.deleteMany({}),
    Service.deleteMany({}),
    Infrastructure.deleteMany({}),
    Issue.deleteMany({}),
    Feedback.deleteMany({}),
  ]);

  const admin = await User.create({
    name: "City Admin",
    email: process.env.SEED_ADMIN_EMAIL || "admin@smartcity.com",
    password: process.env.SEED_ADMIN_PASSWORD || "Admin@123",
    role: "admin",
  });
  const user = await User.create({
    name: "General Citizen",
    email: process.env.SEED_USER_EMAIL || "user@smartcity.com",
    password: process.env.SEED_USER_PASSWORD || "User@123",
    role: "user",
  });

  await CityInfo.create({
    cityName: "Metropolis",
    tagline: "Connected, clean, and citizen-first",
    about: "Smart infrastructure and transparent public services for a better urban life.",
    population: 1200000,
    areaSqKm: 540,
    helplines: [
      { label: "Emergency", number: "112" },
      { label: "Water Board", number: "1800-100-200" },
      { label: "Electricity", number: "1800-100-300" },
    ],
    website: "https://metropolis.gov",
  });

  const services = await Service.insertMany([
    { type: "hospital", name: "City General Hospital", details: "24/7 emergency and trauma care", contact: "+91-9876500011", location: { address: "Central Avenue", lat: 12.9716, lng: 77.5946 } },
    { type: "transport", name: "Metro Line A", details: "Fast transit corridor", contact: "+91-9876500012", location: { address: "Metro Hub", lat: 12.965, lng: 77.6 } },
    { type: "water", name: "Water Supply Zone 3", details: "Daily supply schedule updates", contact: "+91-9876500013", location: { address: "Ward 18", lat: 12.98, lng: 77.58 } },
    { type: "electricity", name: "Power Grid South", details: "Outage management center", contact: "+91-9876500014", location: { address: "Industrial Block", lat: 12.95, lng: 77.61 } },
    { type: "amenity", name: "Green Park", details: "Public recreation area", contact: "+91-9876500015", location: { address: "Lake Road", lat: 12.975, lng: 77.59 } },
  ]);

  await Infrastructure.insertMany([
    { type: "roads", name: "Ring Road Segment 1", details: "High traffic stretch", condition: "fair", location: { address: "North Ring", lat: 12.99, lng: 77.57 }, lastInspectedAt: new Date() },
    { type: "drainage", name: "Drain Channel 4", details: "Needs desilting", condition: "poor", location: { address: "Ward 11", lat: 12.96, lng: 77.56 }, lastInspectedAt: new Date() },
    { type: "street_lights", name: "Main Street Lights", details: "LED network", condition: "good", location: { address: "Main Street", lat: 12.97, lng: 77.62 }, lastInspectedAt: new Date() },
  ]);

  const issues = await Issue.insertMany([
    {
      title: "Large pothole near school",
      description: "Pothole causing traffic and safety hazard.",
      status: "pending",
      serviceType: "roads",
      category: categorizeText("pothole road"),
      location: { address: "Sunrise School Road", point: { type: "Point", coordinates: [77.595, 12.972] } },
      userId: user._id,
      history: [{ by: user._id, action: "created", note: "Initial report", status: "pending" }],
    },
    {
      title: "Street light not working",
      description: "Dark stretch at night, unsafe for pedestrians.",
      status: "in_progress",
      serviceType: "electricity",
      category: categorizeText("street light"),
      location: { address: "Main Street Junction", point: { type: "Point", coordinates: [77.602, 12.969] } },
      userId: user._id,
      history: [
        { by: user._id, action: "created", note: "Initial report", status: "pending" },
        { by: admin._id, action: "status_changed", note: "Assigned maintenance team", status: "in_progress" },
      ],
    },
  ]);

  await Feedback.insertMany([
    { rating: 4, comment: "Metro service is reliable and clean.", serviceId: services[1]._id, userId: user._id, category: categorizeText("Metro service is reliable") },
    { rating: 3, comment: "Water pressure drops in the evening.", serviceId: services[2]._id, userId: user._id, category: categorizeText("Water pressure drops") },
    { rating: 5, comment: "Hospital emergency response is excellent.", serviceId: services[0]._id, userId: user._id, category: categorizeText("Hospital emergency response") },
  ]);

  // eslint-disable-next-line no-console
  console.log("Seed complete", {
    admin: admin.email,
    user: user.email,
    sampleIssues: issues.length,
  });
}

run()
  .catch((e) => {
    // eslint-disable-next-line no-console
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await mongoose.connection.close();
  });

