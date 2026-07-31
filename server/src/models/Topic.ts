import { Schema, model, Document, Types } from "mongoose";

export interface ITopic extends Document {
  groupId: Types.ObjectId;
  title: string;
  content: string;
  createdAt: Date;
}

const topicSchema = new Schema<ITopic>(
  {
    groupId: { type: Schema.Types.ObjectId, ref: "Group", required: true },
    title: { type: String, required: true },
    content: { type: String, default: "" },
  },
  { timestamps: true }
);

export default model<ITopic>("Topic", topicSchema);
