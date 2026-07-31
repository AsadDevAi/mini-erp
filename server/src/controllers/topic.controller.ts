import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import {
  createTopic,
  getGroupTopics,
  getTopicById,
  updateTopic,
  deleteTopic,
} from "../services/topic.service";

const topicSchema = z.object({
  title: z.string().min(1),
  content: z.string().optional().default(""),
});

export const createTopicController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = topicSchema.parse(req.body);
    const topic = await createTopic(req.params.groupId, body.title, body.content);
    res.status(201).json(topic);
  } catch (err) {
    next(err);
  }
};

export const getGroupTopicsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const topics = await getGroupTopics(req.params.groupId);
    res.json(topics);
  } catch (err) {
    next(err);
  }
};

export const getTopicByIdController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const topic = await getTopicById(req.params.id);
    if (!topic) {
      res.status(404).json({ message: "Mavzu topilmadi" });
      return;
    }
    res.json(topic);
  } catch (err) {
    next(err);
  }
};

export const updateTopicController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = topicSchema.parse(req.body);
    const topic = await updateTopic(req.params.id, body.title, body.content);
    res.json(topic);
  } catch (err) {
    next(err);
  }
};

export const deleteTopicController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteTopic(req.params.id);
    res.json({ message: "Mavzu o'chirildi" });
  } catch (err) {
    next(err);
  }
};
