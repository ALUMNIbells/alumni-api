import "dotenv/config";
import mongoose from "mongoose";
import { Resend } from "resend";
import { listEnv } from "swiftenv";
import Transaction from "../models/Transaction.js";
import { ensureStudentAccount } from "../utils/ensureStudentAccount.js";
import { CLEARANCE_TYPE_TO_STUDENT_TYPE } from "../utils/studentTypes.js";
import { welcomeEmailTemplate } from "../utils/emailTemplates.js";

const run = async () => {
  if (!process.env.MONGO_URI) throw new Error("MONGO_URI is required");
  await mongoose.connect(process.env.MONGO_URI);
  const resend = new Resend(listEnv().RESEND_API_KEY);
  const transactions = await Transaction.find({
    status: "completed",
    type: { $in: Object.keys(CLEARANCE_TYPE_TO_STUDENT_TYPE) },
  }).sort({ paidAt: -1, createdAt: -1, _id: -1 }).lean();

  // Only the latest successful clearance payment per matric number determines
  // the account's student type.
  const latestByMatricNo = new Map();
  for (const transaction of transactions) {
    const key = transaction.matricNo?.trim().toLowerCase();
    if (key && !latestByMatricNo.has(key)) latestByMatricNo.set(key, transaction);
  }

  let created = 0;
  let alreadyHadAccount = 0;
  let emailsSent = 0;
  let emailFailures = 0;
  for (const transaction of latestByMatricNo.values()) {
    try {
      const result = await ensureStudentAccount(transaction);
      if (!result.created) {
        alreadyHadAccount += 1;
        continue;
      }
      created += 1;
      try {
        const { error } = await resend.emails.send({
          from: "Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>",
          to: result.student.email,
          subject: "Your Bells University Alumni account is ready",
          html: welcomeEmailTemplate(result.student.fullName, result.temporaryPassword),
        });
        if (error) {
          emailFailures += 1;
          console.error(`Welcome email failed for ${result.student.email}:`, error.message || error);
        } else {
          emailsSent += 1;
        }
      } catch (error) {
        emailFailures += 1;
        console.error(`Welcome email failed for ${result.student.email}:`, error.message);
      }
    } catch (error) {
      console.error(`Account creation failed for matric number ${transaction.matricNo}:`, error.message);
    }
  }
  console.log(JSON.stringify({
    qualifyingPayments: transactions.length,
    uniqueStudents: latestByMatricNo.size,
    created,
    alreadyHadAccount,
    emailsSent,
    emailFailures,
  }, null, 2));
};

run().catch((error) => {
  console.error("Clearance account backfill failed:", error);
  process.exitCode = 1;
}).finally(async () => {
  await mongoose.disconnect();
});
