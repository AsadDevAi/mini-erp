import { Request, Response, NextFunction } from "express";
import { z } from "zod";
import {
  createGroup,
  getTeacherGroups,
  getGroupById,
  joinGroup,
  getStudentGroups,
  removeMember,
} from "../services/group.service";
import User from "../models/User";
import { Types } from "mongoose";

const createGroupSchema = z.object({
  name: z.string().min(1),
  description: z.string().optional().default(""),
});

const joinGroupSchema = z.object({
  inviteCode: z.string().length(6),
});

const getDbUser = async (clerkId: string) => {
  return User.findOne({ clerkId });
};

export const createGroupController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const body = createGroupSchema.parse(req.body);
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.status(404).json({ message: "Foydalanuvchi topilmadi" });
      return;
    }
    const group = await createGroup(dbUser._id as Types.ObjectId, body.name, body.description);
    res.status(201).json(group);
  } catch (err) {
    next(err);
  }
};

export const getTeacherGroupsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.json([]);
      return;
    }
    const groups = await getTeacherGroups(dbUser._id as Types.ObjectId);
    res.json(groups);
  } catch (err) {
    next(err);
  }
};

export const getGroupByIdController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const group = await getGroupById(req.params.id);
    if (!group) {
      res.status(404).json({ message: "Guruh topilmadi" });
      return;
    }
    res.json(group);
  } catch (err) {
    next(err);
  }
};

export const joinGroupController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const body = joinGroupSchema.parse(req.body);
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.status(404).json({ message: "Foydalanuvchi topilmadi" });
      return;
    }
    const group = await joinGroup(dbUser._id as Types.ObjectId, body.inviteCode);
    res.json(group);
  } catch (err) {
    next(err);
  }
};

export const getStudentGroupsController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.json([]);
      return;
    }
    const groups = await getStudentGroups(dbUser._id as Types.ObjectId);
    res.json(groups);
  } catch (err) {
    next(err);
  }
};

export const removeMemberController = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const auth = (req as any).auth;
    const dbUser = await getDbUser(auth.userId);
    if (!dbUser) {
      res.status(404).json({ message: "Foydalanuvchi topilmadi" });
      return;
    }
    const group = await removeMember(req.params.id, req.params.memberId, dbUser._id as Types.ObjectId);
    res.json(group);
  } catch (err) {
    next(err);
  }
};
