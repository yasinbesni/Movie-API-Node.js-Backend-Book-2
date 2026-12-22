import mongoose from "mongoose";
import { AUDIT_EVENTS } from "../../constants/auditEvents.js";

const schema = new mongoose.Schema(
  {
    action: { type: String, required: true, enum: Object.values(AUDIT_EVENTS) },
    actorId: mongoose.Schema.Types.ObjectId,
    targetId: mongoose.Schema.Types.ObjectId,
    outcome: { type: String, required: true, enum: ["success", "rejected"] },
  },
  { timestamps: true },
);

export const AuditEvent =
  mongoose.models.AuditEvent || mongoose.model("AuditEvent", schema);
