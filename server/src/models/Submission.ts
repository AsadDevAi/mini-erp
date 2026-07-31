import { Schema, model, Document, Types } from "mongoose";

export interface ISubmission extends Document {
  homeworkId: Types.ObjectId;
  studentId: Types.ObjectId;
  textAnswer: string;
  fileUrl?: string;
  status: "submitted" | "graded";
  score?: number;
  feedback?: string;
  submittedAt: Date;
  gradedAt?: Date;
}

const submissionSchema = new Schema<ISubmission>(
  {
    homeworkId: { type: Schema.Types.ObjectId, ref: "Homework", required: true },
    studentId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    textAnswer: { type: String, default: "" },
    fileUrl: { type: String, default: null },
    status: { type: String, enum: ["submitted", "graded"], default: "submitted" },
    score: { type: Number, default: null },
    feedback: { type: String, default: null },
    submittedAt: { type: Date, default: Date.now },
    gradedAt: { type: Date, default: null },
  },
  { timestamps: true }
);

export default model<ISubmission>("Submission", submissionSchema);
