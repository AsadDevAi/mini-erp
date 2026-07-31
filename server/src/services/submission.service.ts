import { Types } from "mongoose";
import streamifier from "streamifier";
import cloudinary from "../config/cloudinary";
import Submission from "../models/Submission";

const uploadToCloudinary = (buffer: Buffer): Promise<string> => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: "erp-submissions", resource_type: "auto" },
      (error, result) => {
        if (error) return reject(error);
        resolve(result!.secure_url);
      }
    );
    streamifier.createReadStream(buffer).pipe(stream);
  });
};

export const submitHomework = async (
  homeworkId: string,
  studentId: Types.ObjectId,
  textAnswer: string,
  file?: Express.Multer.File
) => {
  const existing = await Submission.findOne({
    homeworkId: new Types.ObjectId(homeworkId),
    studentId,
  });
  if (existing) {
    const err: any = new Error("Siz bu uy ishini allaqachon topshirgansiz");
    err.status = 400;
    throw err;
  }

  let fileUrl: string | undefined;
  if (file) {
    fileUrl = await uploadToCloudinary(file.buffer);
  }

  return Submission.create({
    homeworkId: new Types.ObjectId(homeworkId),
    studentId,
    textAnswer,
    fileUrl,
    status: "submitted",
  });
};

export const getHomeworkSubmissions = async (homeworkId: string) => {
  return Submission.find({ homeworkId }).populate("studentId", "fullName email").sort({ submittedAt: -1 });
};

export const getStudentSubmissions = async (studentId: Types.ObjectId) => {
  return Submission.find({ studentId })
    .populate({
      path: "homeworkId",
      select: "title deadline groupId",
      populate: { path: "groupId", select: "name" },
    })
    .sort({ submittedAt: -1 });
};

export const gradeSubmission = async (
  submissionId: string,
  score: number,
  feedback: string
) => {
  return Submission.findByIdAndUpdate(
    submissionId,
    { score, feedback, status: "graded", gradedAt: new Date() },
    { new: true }
  );
};
