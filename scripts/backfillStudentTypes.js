import "dotenv/config";
import mongoose from "mongoose";
import Student from "../models/Student.js";
import Transaction from "../models/Transaction.js";

const transactionToStudentType = {
  "ALUMNI CLEARANCE DUES": "undergraduate",
  "ALUMNI CLEARANCE DUES - MSC": "MSC",
  "ALUMNI CLEARANCE DUES - PGD": "PGD",
  "ALUMNI CLEARANCE DUES - PHD": "PHD",
  "ALUMNI CLEARANCE DUES - MBA": "MBA",
  "ALUMNI CLEARANCE DUES - M. ENG": "M.ENG",
  "ALUMNI CLEARANCE DUES - M. PHIL": "M.PHIL",
};

const run = async () => {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is required");
  await mongoose.connect(process.env.MONGO_URI);
  const duesTypes = Object.keys(transactionToStudentType);
  const transactions = await Transaction.find({ status: "completed", type: { $in: duesTypes } })
    .sort({ createdAt: -1, _id: -1 }).select("email type").lean();
  const latestByEmail = new Map();
  for (const transaction of transactions) {
    const email = transaction.email?.trim().toLowerCase();
    if (email && !latestByEmail.has(email)) latestByEmail.set(email, transactionToStudentType[transaction.type]);
  }
  let updated = 0;
  for (const [email, studentType] of latestByEmail) {
    const result = await Student.updateMany({ email: new RegExp(`^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") }, { $set: { studentType } });
    updated += result.modifiedCount;
  }
  console.log(`Backfill complete: updated ${updated} student record(s) from ${latestByEmail.size} latest dues transaction(s).`);
};

run().catch((error) => {
  console.error("Student type backfill failed:", error);
  process.exitCode = 1;
}).finally(async () => {
  await mongoose.disconnect();
});
