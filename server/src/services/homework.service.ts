import { Types } from "mongoose";
import Homework from "../models/Homework";

export const createHomework = async (
  groupId: string,
  topicId: string | null,
  title: string,
  description: string,
  deadline: Date
) => {
  return Homework.create({
    groupId: new Types.ObjectId(groupId),
    topicId: topicId ? new Types.ObjectId(topicId) : null,
    title,
    description,
    deadline,
  });
};

export const getGroupHomeworks = async (groupId: string) => {
  return Homework.find({ groupId }).populate("topicId", "title").sort({ deadline: 1 });
};

export const getHomeworkById = async (homeworkId: string) => {
  return Homework.findById(homeworkId);
};

export const updateHomework = async (
  homeworkId: string,
  data: { title?: string; description?: string; deadline?: Date }
) => {
  return Homework.findByIdAndUpdate(homeworkId, data, { new: true });
};

export const deleteHomework = async (homeworkId: string) => {
  return Homework.findByIdAndDelete(homeworkId);
};
