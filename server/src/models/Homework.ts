import { Schema, model, Document, Types } from "mongoose";

export interface IHomework extends Document {
  groupId: Types.ObjectId;
  topicId?: Types.ObjectId;
  title: string;
  description: string;
  deadline: Date;
  createdAt: Date;
}

const homeworkSchema = new Schema<IHomework>(
  {
    groupId: { type: Schema.Types.ObjectId, ref: "Group", required: true },
    topicId: { type: Schema.Types.ObjectId, ref: "Topic", default: null },
    title: { type: String, required: true },
    description: { type: String, default: "" },
    deadline: { type: Date, required: true },
  },
  { timestamps: true }
);

export default model<IHomework>("Homework", homeworkSchema);
