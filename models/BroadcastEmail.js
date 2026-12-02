import mongoose from "mongoose";

const BroadcastEmailSchema = new mongoose.Schema({
  subject: { type: String, required: true },
  title: { type: String, required: true },
  body: { type: String, required: true },
  studentType: { type: String, default: null },
  imageUrl: { type: String, default: null },
  recipientCount: { type: Number, required: true },
  sentCount: { type: Number, required: true, default: 0 },
  failedCount: { type: Number, required: true, default: 0 },
  status: { type: String, enum: ["completed", "partial", "failed"], required: true },
  sentBy: { type: mongoose.Schema.Types.ObjectId, ref: "Admin", required: true },
  recipients: [{
    email: { type: String, required: true },
    status: { type: String, enum: ["sent", "failed"], required: true },
    error: { type: String, default: null },
  }],
}, { timestamps: true });

BroadcastEmailSchema.index({ createdAt: -1 });

export default mongoose.model("BroadcastEmail", BroadcastEmailSchema);
