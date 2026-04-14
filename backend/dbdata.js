// insertDoctors.js

const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://2024sambitsarkar_db_user:ugFTbfIMQAMcXXgG@cluster0.npcc9fj.mongodb.net/?appName=Cluster0";

const client = new MongoClient(uri);

async function run() {
  try {
    await client.connect();
    console.log("✅ Connected to MongoDB");

    // ✅ IMPORTANT: test DB and doctor collection
    const db = client.db("test");
    const collection = db.collection("doctor");

    const doctors = [
      {
        email: "john.doe@example.com",
        password: "pass123",
        firstName: "John",
        lastName: "Doe",
        specialization: "Cardiologist",
        experience: 10,
        education: "MBBS, MD",
        phone: "9876543210",
        licenseNumber: "LIC1001",
        userType: "doctor",
        createdAt: new Date()
      },
      {
        email: "jane.smith@example.com",
        password: "pass456",
        firstName: "Jane",
        lastName: "Smith",
        specialization: "Dermatologist",
        experience: 7,
        education: "MBBS, DDVL",
        phone: "9123456780",
        licenseNumber: "LIC1002",
        userType: "doctor",
        createdAt: new Date()
      },
      {
        email: "raj.kumar@example.com",
        password: "pass789",
        firstName: "Raj",
        lastName: "Kumar",
        specialization: "Orthopedic",
        experience: 12,
        education: "MBBS, MS",
        phone: "9988776655",
        licenseNumber: "LIC1003",
        userType: "doctor",
        createdAt: new Date()
      }
    ];

    const result = await collection.insertMany(doctors);

    console.log(`✅ ${result.insertedCount} doctors inserted into test.doctor`);
  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
    console.log("🔌 Connection closed");
  }
}

run();