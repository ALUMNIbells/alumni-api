import { randomBytes } from "node:crypto";
import bcrypt from "bcryptjs";
import Student from "../models/Student.js";
import { getStudentTypeFromClearance } from "./studentTypes.js";

export const ensureStudentAccount = async (transaction) => {
  const studentType = getStudentTypeFromClearance(transaction.type);
  if (!studentType) return { created: false, student: null };

  const email = transaction.email.trim().toLowerCase();
  let student = await Student.findOne({ $or: [{ matricNo: transaction.matricNo }, { email: new RegExp(`^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") }] });
  if (student) {
    if (student.studentType !== studentType) {
      student.studentType = studentType;
      await student.save();
    }
    return { created: false, student };
  }

  const temporaryPassword = randomBytes(18).toString("base64url");
  const password = await bcrypt.hash(temporaryPassword, 10);
  try {
    student = await Student.create({
      matricNo: transaction.matricNo,
      fullName: transaction.fullName,
      email,
      phone: transaction.phone,
      college: transaction.college,
      course: transaction.course,
      studentType,
      password,
      verified: true,
      mustResetPassword: true,
    });
    return { created: true, student, temporaryPassword };
  } catch (error) {
    // Payment verification can be retried or called concurrently; a duplicate
    // key means another request may have created the account first.
    if (error?.code !== 11000) throw error;
    student = await Student.findOne({ $or: [{ matricNo: transaction.matricNo }, { email: new RegExp(`^${email.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}$`, "i") }] });
    if (!student) throw error;
    return { created: false, student };
  }
};
