import { Schema, model, Document, Types } from "mongoose";

export interface IGroup extends Document {
  teacherId: Types.ObjectId;
  name: string;
  description: string;
  inviteCode: string;
  memberIds: Types.ObjectId[];
  createdAt: Date;
}

const groupSchema = new Schema<IGroup>(
  {
    teacherId: { type: Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    description: { type: String, default: "" },
    inviteCode: { type: String, required: true, unique: true },
    memberIds: [{ type: Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true }
);

export default model<IGroup>("Group", groupSchema);
