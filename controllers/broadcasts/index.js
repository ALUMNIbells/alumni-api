import { Resend } from "resend";
import { listEnv } from "swiftenv";
import Student, { STUDENT_TYPES } from "../../models/Student.js";
import BroadcastEmail from "../../models/BroadcastEmail.js";
import { broadcastEmailTemplate } from "../../utils/emailTemplates.js";
import cloudinary from "../../utils/cloudinary.js";
import streamifier from "streamifier";

const resend = new Resend(listEnv().RESEND_API_KEY);

const uploadBroadcastImage = (buffer) => new Promise((resolve, reject) => {
  const stream = cloudinary.uploader.upload_stream(
    { folder: "broadcast-emails", resource_type: "image" },
    (error, result) => error ? reject(error) : resolve(result),
  );
  streamifier.createReadStream(buffer).pipe(stream);
});

const isSupportedImage = (buffer) => {
  const isJpeg = buffer.length >= 3 && buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff;
  const isPng = buffer.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const signature = buffer.subarray(0, 6).toString("ascii");
  const isGif = signature === "GIF87a" || signature === "GIF89a";
  const isWebp = buffer.subarray(0, 4).toString("ascii") === "RIFF"
    && buffer.subarray(8, 12).toString("ascii") === "WEBP";
  return isJpeg || isPng || isGif || isWebp;
};

export const sendBroadcast = async (req, res) => {
  try {
    const { subject, title, body, studentType } = req.body;
    if (![subject, title, body].every((value) => typeof value === "string" && value.trim())) {
      return res.status(400).json({ message: "subject, title, and body are required strings" });
    }
    if (subject.length > 200 || title.length > 200 || body.length > 20000) {
      return res.status(400).json({ message: "subject/title must be at most 200 characters and body at most 20000 characters" });
    }
    if (req.file && !isSupportedImage(req.file.buffer)) {
      return res.status(400).json({ message: "Uploaded file is not a supported image" });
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

    let imageUrl = null;
    if (req.file) {
      try {
        const uploadedImage = await uploadBroadcastImage(req.file.buffer);
        imageUrl = uploadedImage.secure_url;
      } catch (error) {
        console.error("Broadcast image upload failed:", error.message);
        return res.status(502).json({ message: "Failed to upload broadcast image" });
      }
    }

    const recipients = [];
    for (let offset = 0; offset < students.length; offset += 10) {
      const group = students.slice(offset, offset + 10);
      const outcomes = await Promise.all(group.map(async (student) => {
        try {
          const { error } = await resend.emails.send({
            from: "Bells University Alumni Association <noreply@notifications.bellsuniversityalumni.com>",
            to: student.email,
            subject: subject.trim(),
            html: broadcastEmailTemplate(title.trim(), body.trim(), student.fullName, imageUrl),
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
      subject: subject.trim(), title: title.trim(), body: body.trim(), studentType: normalizedType, imageUrl,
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
        .select("subject title body studentType imageUrl recipientCount sentCount failedCount status sentBy createdAt recipients")
        .populate("sentBy", "fullName email").lean(),
      BroadcastEmail.countDocuments(),
    ]);
    return res.status(200).json({ items, pagination: { page, limit, total, pages: Math.ceil(total / limit) } });
  } catch (error) {
    console.error("Broadcast history error:", error);
    return res.status(500).json({ message: "Failed to retrieve broadcast history" });
  }
};
