import { Schema, model, Document } from "mongoose";

export interface IUser extends Document {
  clerkId: string;
  email: string;
  fullName: string;
  role: "teacher" | "student";
  createdAt: Date;
}

const userSchema = new Schema<IUser>(
  {
    clerkId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    fullName: { type: String, required: true },
    role: { type: String, enum: ["teacher", "student"], required: true },
  },
  { timestamps: true }
);

export default model<IUser>("User", userSchema);
