
const mongoose = require("mongoose");
const { Schema } = mongoose;

const userSchema = new Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  email: { type: String, required: true, unique: true, lowercase: true, trim: true },
  password: { type: String, required: true, select: false },
  role: { type: String, enum: ["student", "teacher", "admin"], default: "student" },
  phone: String, college: String, department: String, semester: Number,
  bio: String, profileImage: String, isActive: { type: Boolean, default: true }
}, { timestamps: true });

const lessonSchema = new Schema({
  title: { type: String, required: true }, description: String, content: String,
  video_url: String, lesson_order: { type: Number, default: 1 }
}, { _id: true });

const courseSchema = new Schema({
  title: { type: String, required: true, trim: true },
  description: String, subject: String, semester: Number,
  teacher_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  status: { type: String, enum: ["active", "inactive"], default: "active" },
  language: { type: String, default: "English" },
  level: { type: String, default: "Beginner" },
  thumbnail: String, is_free: { type: Boolean, default: true },
  lessons: [lessonSchema]
}, { timestamps: true });

const resourceSchema = new Schema({
  title: { type: String, required: true }, description: String, subject: String,
  semester: Number, resource_type: { type: String, default: "OTHER" },
  file_path: String, external_url: String,
  uploaded_by: { type: Schema.Types.ObjectId, ref: "User", required: true },
  approval_status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  download_count: { type: Number, default: 0 }
}, { timestamps: true });

const enrollmentSchema = new Schema({
  student_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  course_id: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  status: { type: String, enum: ["active", "completed", "cancelled"], default: "active" },
  progress: { type: Number, default: 0 }
}, { timestamps: true });
enrollmentSchema.index({ student_id: 1, course_id: 1 }, { unique: true });

const bookmarkSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  course_id: { type: Schema.Types.ObjectId, ref: "Course" },
  resource_id: { type: Schema.Types.ObjectId, ref: "Resource" }
}, { timestamps: true });

const quizQuestionSchema = new Schema({
  question: { type: String, required: true },
  option_a: String, option_b: String, option_c: String, option_d: String,
  correct_answer: { type: String, required: true },
  explanation: String, marks: { type: Number, default: 1 }
}, { _id: true });

const quizSchema = new Schema({
  title: { type: String, required: true }, description: String,
  course_id: { type: Schema.Types.ObjectId, ref: "Course" },
  created_by: { type: Schema.Types.ObjectId, ref: "User", required: true },
  duration_minutes: { type: Number, default: 15 },
  questions: [quizQuestionSchema]
}, { timestamps: true });

const quizResultSchema = new Schema({
  quiz_id: { type: Schema.Types.ObjectId, ref: "Quiz", required: true },
  student_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  score: Number, total_marks: Number, answers: Schema.Types.Mixed
}, { timestamps: true });

const doubtSchema = new Schema({
  student_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  assigned_teacher_id: { type: Schema.Types.ObjectId, ref: "User" },
  title: { type: String, required: true }, description: { type: String, required: true },
  subject: String, status: { type: String, enum: ["pending", "answered", "resolved"], default: "pending" },
  answers: [{ teacher_id: { type: Schema.Types.ObjectId, ref: "User" }, answer: String, created_at: { type: Date, default: Date.now }, votes: [{ user_id: Schema.Types.ObjectId, vote: String }] }],
  follow_ups: [{ user_id: Schema.Types.ObjectId, message: String, created_at: { type: Date, default: Date.now } }]
}, { timestamps: true });

const threadSchema = new Schema({
  student_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  teacher_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  subject: String
}, { timestamps: true });

const messageSchema = new Schema({
  thread_id: { type: Schema.Types.ObjectId, ref: "MessageThread", required: true },
  sender_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  message: { type: String, required: true }, is_read: { type: Boolean, default: false }
}, { timestamps: true });

const notificationSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  title: String, message: String, type: String, is_read: { type: Boolean, default: false }
}, { timestamps: true });

const feedbackSchema = new Schema({
  user_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  subject: String, message: { type: String, required: true }, rating: { type: Number, min: 1, max: 5 }
}, { timestamps: true });

const certificateSchema = new Schema({
  student_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  course_id: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  certificate_code: { type: String, unique: true }
}, { timestamps: true });

const progressSchema = new Schema({
  student_id: { type: Schema.Types.ObjectId, ref: "User", required: true },
  course_id: { type: Schema.Types.ObjectId, ref: "Course", required: true },
  lesson_id: Schema.Types.ObjectId, completed: { type: Boolean, default: false },
  progress_percentage: { type: Number, default: 0 }, last_accessed: { type: Date, default: Date.now }
}, { timestamps: true });

module.exports = {
  User: mongoose.model("User", userSchema),
  Course: mongoose.model("Course", courseSchema),
  Resource: mongoose.model("Resource", resourceSchema),
  Enrollment: mongoose.model("Enrollment", enrollmentSchema),
  Bookmark: mongoose.model("Bookmark", bookmarkSchema),
  Quiz: mongoose.model("Quiz", quizSchema),
  QuizResult: mongoose.model("QuizResult", quizResultSchema),
  Doubt: mongoose.model("Doubt", doubtSchema),
  MessageThread: mongoose.model("MessageThread", threadSchema),
  Message: mongoose.model("Message", messageSchema),
  Notification: mongoose.model("Notification", notificationSchema),
  Feedback: mongoose.model("Feedback", feedbackSchema),
  Certificate: mongoose.model("Certificate", certificateSchema),
  Progress: mongoose.model("Progress", progressSchema)
};
