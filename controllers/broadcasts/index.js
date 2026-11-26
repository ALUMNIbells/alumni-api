import { Resend } from "resend";
import { listEnv } from "swiftenv";
import Student, { STUDENT_TYPES } from "../../models/Student.js";
import BroadcastEmail from "../../models/BroadcastEmail.js";
import { broadcastEmailTemplate } from "../../utils/emailTemplates.js";

const resend = new Resend(listEnv().RESEND_API_KEY);

export const sendBroadcast = async (req, res) => {
  try {
    const { subject, title, body, studentType } = req.body;
    if (![subject, title, body].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "subject, title, and body are required strings" });
    }
    if (subject.length > 200 || title.length > 200 || body.length > 20000) {
      return res.status(400).json({ message: "subject/title must be at most 200 characters and body at most 20000 characters" });
    }
    let normalizedType = null;
    if (studentType !== undefined && studentType !== null && studentType !== "all") {
      normalizedType = STUDENT_TYPES.find((type) => type.toLowerCase() === String(studentType).trim().toLowerCase());
      if (!normalizedType) return res.status(400).json({ message: `studentType must be "all" or one of: ${STUDENT_TYPES.join(", ")}` });
    }

    const query = { email: { $exists: true, $nin: [null, ""] } };
    if (normalizedType) query.studentType = normalizedType;
    const students = await Student.find(query).select("email fullName").lean();
    if (!students.length) return res.status(404).json({ message: "No students found for this audience" });

    const recipients = [];
    for (let offset = 0; offset < students.length; offset += 10) {
      const group = students.slice(offset, offset + 10);
      const outcomes = await Promise.all(group.map(async (student) => {
        try {
          const { error } = await resend.emails.send({
            from: "Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>",
            to: student.email,
            subject: subject.trim(),
            html: broadcastEmailTemplate(title.trim(), body.trim(), student.fullName),
          });
          return { email: student.email, status: error ? "failed" : "sent", error: error?.message || null };
        } catch (error) {
          return { email: student.email, status: "failed", error: error.message || "Resend request failed" };
        }
      }));
      recipients.push(...outcomes);
    }
    const sentCount = recipients.filter(({ status }) => status === "sent").length;
    const failedCount = recipients.length - sentCount;
    const broadcast = await BroadcastEmail.create({
      subject: subject.trim(), title: title.trim(), body: body.trim(), studentType: normalizedType,
      recipientCount: recipients.length, sentCount, failedCount,
      status: sentCount === 0 ? "failed" : failedCount ? "partial" : "completed",
      sentBy: req.user.id, recipients,
    });
    return res.status(failedCount ? 207 : 200).json({
      message: "Broadcast processing completed", broadcastId: broadcast._id,
      recipientCount: recipients.length, sentCount, failedCount,
    });
  } catch (error) {
    console.error("Broadcast email error:", error);
    return res.status(500).json({ message: "Failed to send broadcast" });
  }
};

export const getBroadcastHistory = async (req, res) => {
  try {
    const page = Math.max(1, Number.parseInt(req.query.page, 10) || 1);
    const limit = Math.min(100, Math.max(1, Number.parseInt(req.query.limit, 10) || 20));
    const [items, total] = await Promise.all([
      BroadcastEmail.find().sort({ createdAt: -1 }).skip((page - 1) * limit).limit(limit)
        .select("subject title body studentType recipientCount sentCount failedCount status sentBy createdAt recipients")
        .populate("sentBy", "fullName email").lean(),
      BroadcastEmail.countDocuments(),
    ]);
    return res.status(200).json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    console.error("Broadcast history error:", error);
    return res.status(500).json({ message: "Failed to retrieve broadcast history" });
  }
};
