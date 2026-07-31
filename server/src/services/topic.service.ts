import { Types } from "mongoose";
import Topic from "../models/Topic";

export const createTopic = async (
  groupId: string,
  title: string,
  content: string
) => {
  return Topic.create({ groupId: new Types.ObjectId(groupId), title, content });
};

export const getGroupTopics = async (groupId: string) => {
  return Topic.find({ groupId }).sort({ createdAt: -1 });
};

export const getTopicById = async (topicId: string) => {
  return Topic.findById(topicId);
};

export const updateTopic = async (topicId: string, title: string, content: string) => {
  return Topic.findByIdAndUpdate(topicId, { title, content }, { new: true });
};

export const deleteTopic = async (topicId: string) => {
  return Topic.findByIdAndDelete(topicId);
};
