import { Types } from "mongoose";
import Group from "../models/Group";

const generateInviteCode = (): string => {
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
};

const createUniqueCode = async (): Promise<string> => {
  let code = generateInviteCode();
  let exists = await Group.findOne({ inviteCode: code });
  while (exists) {
    code = generateInviteCode();
    exists = await Group.findOne({ inviteCode: code });
  }
  return code;
};

export const createGroup = async (
  teacherId: Types.ObjectId,
  name: string,
  description: string
) => {
  const inviteCode = await createUniqueCode();
  return Group.create({ teacherId, name, description, inviteCode });
};

export const getTeacherGroups = async (teacherId: Types.ObjectId) => {
  return Group.find({ teacherId }).sort({ createdAt: -1 });
};

export const getGroupById = async (groupId: string) => {
  return Group.findById(groupId).populate("memberIds", "fullName email");
};

export const joinGroup = async (studentId: Types.ObjectId, inviteCode: string) => {
  const group = await Group.findOne({ inviteCode });
  if (!group) {
    const err: any = new Error("Guruh topilmadi");
    err.status = 404;
    throw err;
  }
  const alreadyMember = group.memberIds.some((id) => id.equals(studentId));
  if (alreadyMember) {
    const err: any = new Error("Siz allaqachon bu guruh a'zosisiz");
    err.status = 400;
    throw err;
  }
  group.memberIds.push(studentId);
  await group.save();
  return group;
};

export const getStudentGroups = async (studentId: Types.ObjectId) => {
  return Group.find({ memberIds: studentId }).sort({ createdAt: -1 });
};

export const removeMember = async (groupId: string, memberId: string, teacherId: Types.ObjectId) => {
  const group = await Group.findOne({ _id: groupId, teacherId });
  if (!group) {
    const err: any = new Error("Guruh topilmadi");
    err.status = 404;
    throw err;
  }
  group.memberIds = group.memberIds.filter((id) => !id.equals(new Types.ObjectId(memberId)));
  await group.save();
  return group;
};
