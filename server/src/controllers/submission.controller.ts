import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import {
  submitHomework,
  getHomeworkSubmissions,
  getStudentSubmissions,
  gradeSubmission,
} from "../services/submission.service";
import User from "../models/User";
import { Types } from "mongoose";

const gradeSchema = z.object({
  score: z.number().min(0).max(100),
  feedback: z.string().optional().default(""),
});

const getDbUser = async (clerkId: string) => {
  return User.findOne({ clerkId });
};

export const submitHomeworkController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.status(404).json({ message: "Foydalanuvchi topilmadi" });
      return;
    }
    const textAnswer = req.body.textAnswer || "";
    const file = (req as any).file as Express.Multer.File | undefined;
    const submission = await submitHomework(
      req.params.homeworkId,
      dbUser._id as Types.ObjectId,
      textAnswer,
      file
    );
    res.status(201).json(submission);
  } catch (err) {
    next(err);
  }
};

export const getHomeworkSubmissionsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const submissions = await getHomeworkSubmissions(req.params.homeworkId);
    res.json(submissions);
  } catch (err) {
    next(err);
  }
};

export const getStudentSubmissionsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.status(404).json({ message: "Foydalanuvchi topilmadi" });
      return;
    }
    const submissions = await getStudentSubmissions(dbUser._id as Types.ObjectId);
    res.json(submissions);
  } catch (err) {
    next(err);
  }
};

export const gradeSubmissionController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const body = gradeSchema.parse(req.body);
    const submission = await gradeSubmission(req.params.id, body.score, body.feedback);
    res.json(submission);
  } catch (err) {
    next(err);
  }
};
