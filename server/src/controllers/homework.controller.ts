import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import {
  createHomework,
  getGroupHomeworks,
  getHomeworkById,
  updateHomework,
  deleteHomework,
} from "../services/homework.service";

const homeworkSchema = z.object({
  title: z.string().min(1),
  description: z.string().optional().default(""),
  deadline: z.string().datetime(),
  topicId: z.string().optional().nullable(),
});

export const createHomeworkController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = homeworkSchema.parse(req.body);
    const hw = await createHomework(
      req.params.groupId,
      body.topicId || null,
      body.title,
      body.description,
      new Date(body.deadline)
    );
    res.status(201).json(hw);
  } catch (err) {
    next(err);
  }
};

export const getGroupHomeworksController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const homeworks = await getGroupHomeworks(req.params.groupId);
    res.json(homeworks);
  } catch (err) {
    next(err);
  }
};

export const getHomeworkByIdController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const hw = await getHomeworkById(req.params.id);
    if (!hw) {
      res.status(404).json({ message: "Uy ishi topilmadi" });
      return;
    }
    res.json(hw);
  } catch (err) {
    next(err);
  }
};

export const updateHomeworkController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = homeworkSchema.partial().parse(req.body);
    const hw = await updateHomework(req.params.id, {
      ...body,
      deadline: body.deadline ? new Date(body.deadline) : undefined,
    });
    res.json(hw);
  } catch (err) {
    next(err);
  }
};

export const deleteHomeworkController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    await deleteHomework(req.params.id);
    res.json({ message: "Uy ishi o'chirildi" });
  } catch (err) {
    next(err);
  }
};
