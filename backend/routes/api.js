
const express = require("express");
const mongoose = require("mongoose");
const ChatConversation = require("../models/ChatConversation");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const path = require("path");
const fs = require("fs");
const axios = require("axios");
const { User, Course, Resource, Enrollment, Bookmark, Quiz, QuizResult, Doubt, MessageThread, Message, Notification, Feedback, Certificate, Progress } = require("../models");
const { authenticateToken: auth, optionalAuthenticateToken: optionalAuth, authorizeRoles: roles } = require("../middleware/auth");
const upload = require("../middleware/upload");
const router = express.Router();

const id = x => String(x?._id || x);
const publicUser = u => ({
  id: id(u),
  name: u.name,
  email: u.email,
  role: u.role,
  phone: u.phone,
  college: u.college,
  department: u.department,
  semester: u.semester,
  bio: u.bio,
  isActive: u.isActive
});
const fail = (res, error, message="Request failed.") => { console.error(message, error); return res.status(500).json({ success:false, message }); };
const notify = (user_id, title, message, type="general") => Notification.create({ user_id, title, message, type }).catch(e=>console.error("Notification error",e.message));

// AUTH
router.post("/auth/register", async (req,res)=>{
  try {
    const {name,email,password,role,phone,college,department,semester}=req.body;
    if(!name?.trim() || !email?.trim() || !password) return res.status(400).json({success:false,message:"Name, email and password are required."});
    if(password.length<8) return res.status(400).json({success:false,message:"Password must contain at least 8 characters."});
    const normalized=email.trim().toLowerCase();
    if(await User.exists({email:normalized})) return res.status(409).json({success:false,message:"Email is already registered."});
    const user=await User.create({name:name.trim(),email:normalized,password:await bcrypt.hash(password,12),role:role==="teacher"?"teacher":"student",phone,college,department,semester});
    const token=jwt.sign({id:id(user),role:user.role},process.env.JWT_SECRET,{expiresIn:"7d"});
    res.status(201).json({success:true,message:"Registration successful.",token,user:publicUser(user)});
  } catch(e){ fail(res,e,"Registration failed."); }
});
router.post("/auth/login", async(req,res)=>{
  try{
    const email=(req.body.email||"").trim().toLowerCase(), password=req.body.password||"";
    if(!email||!password) return res.status(400).json({success:false,message:"Email and password are required."});
    const user=await User.findOne({email}).select("+password");
    if(!user || !user.isActive || !(await bcrypt.compare(password,user.password))) return res.status(401).json({success:false,message:"Invalid email or password."});
    const token=jwt.sign({id:id(user),role:user.role},process.env.JWT_SECRET,{expiresIn:"7d"});
    res.json({success:true,message:"Login successful.",token,user:publicUser(user)});
  }catch(e){fail(res,e,"Login failed.");}
});
router.get("/auth/me",auth,async(req,res)=>{const u=await User.findById(req.user.id);res.json({success:true,user:publicUser(u)});});

// PROFILE / USERS
router.get("/users/teachers",auth,async(req,res)=>{
  const teachers=await User.find({role:"teacher",isActive:true}).select("name email").sort({name:1});
  res.json(teachers.map(t=>({id:id(t),name:t.name,email:t.email})));
});
router.get("/users/profile",auth,async(req,res)=>{const u=await User.findById(req.user.id);res.json({success:true,user:publicUser(u)});});
router.put("/users/profile",auth,async(req,res)=>{
  const allowed=["name","phone","college","department","semester","bio"];
  const patch={}; allowed.forEach(k=>{if(req.body[k]!==undefined)patch[k]=req.body[k];});
  const u=await User.findByIdAndUpdate(req.user.id,patch,{new:true,runValidators:true}); res.json({success:true,user:publicUser(u)});
});

// COURSES
router.get("/courses",auth,async(req,res)=>{
  const q=(req.query.search||"").trim();
  const filter=req.user.role==="admin"?{}:req.user.role==="teacher"?{$or:[{status:"active"},{teacher_id:req.user.id}]}:{status:"active"};
  if(q) filter.$or=[{title:new RegExp(q.replace(/[.*+?^${}()|[\]\\]/g,"\\$&"),"i")},{description:new RegExp(q,"i")},{subject:new RegExp(q,"i")}];
  const docs=await Course.find(filter).populate("teacher_id","name").sort({createdAt:-1});
  res.json(docs.map(c=>({...c.toObject(),id:id(c),teacher_id:id(c.teacher_id),teacher_name:c.teacher_id?.name||"LearnShare Teacher"})));
});
router.get("/courses/:courseId",optionalAuth,async(req,res)=>{
  const c=await Course.findOne({_id:req.params.courseId,status:"active"}).populate("teacher_id","name");
  if(!c)return res.status(404).json({success:false,message:"Course not found."});
  const enrolled= req.user ? await Enrollment.exists({course_id:c._id,student_id:req.user.id}) : false;
  res.json({...c.toObject(),id:id(c),teacher_id:id(c.teacher_id),teacher_name:c.teacher_id?.name||"Teacher",lessons:c.lessons.map(l=>({...l.toObject(),id:id(l)})),enrolled:!!enrolled});
});
router.post("/courses",auth,roles("teacher","admin"),async(req,res)=>{
  const {title,description,subject,semester,language,level,thumbnail,is_free}=req.body;
  if(!title?.trim())return res.status(400).json({success:false,message:"Course title is required."});
  const c=await Course.create({title:title.trim(),description,subject,semester,teacher_id:req.user.id,language,level,thumbnail,is_free});
  res.status(201).json({success:true,message:"Course created successfully.",courseId:id(c),course:c});
});
router.put("/courses/:id",auth,roles("teacher","admin"),async(req,res)=>{
  const c=await Course.findById(req.params.id); if(!c)return res.status(404).json({success:false,message:"Course not found."});
  if(req.user.role!=="admin"&&id(c.teacher_id)!==req.user.id)return res.status(403).json({success:false,message:"You can only edit your own courses."});
  ["title","description","subject","semester","language","level","thumbnail","is_free"].forEach(k=>{if(req.body[k]!==undefined)c[k]=req.body[k];});
  if(req.body.status)c.status=req.body.status==="inactive"?"inactive":"active";
  await c.save();res.json({success:true,message:"Course updated successfully."});
});
router.delete("/courses/:id",auth,roles("teacher","admin"),async(req,res)=>{
  const c=await Course.findById(req.params.id);if(!c)return res.status(404).json({success:false,message:"Course not found."});
  if(req.user.role!=="admin"&&id(c.teacher_id)!==req.user.id)return res.status(403).json({success:false,message:"You can only delete your own courses."});
  await Promise.all([Enrollment.deleteMany({course_id:c._id}),Bookmark.deleteMany({course_id:c._id}),Progress.deleteMany({course_id:c._id})]);await c.deleteOne();res.json({success:true,message:"Course deleted."});
});
router.post("/courses/:id/lessons",auth,roles("teacher","admin"),async(req,res)=>{
  const c=await Course.findById(req.params.id);if(!c)return res.status(404).json({success:false,message:"Course not found."});
  if(req.user.role!=="admin"&&id(c.teacher_id)!==req.user.id)return res.status(403).json({success:false,message:"Not your course."});
  if(!req.body.title?.trim())return res.status(400).json({success:false,message:"Lesson title is required."});
  c.lessons.push({title:req.body.title,description:req.body.description,content:req.body.content,video_url:req.body.video_url,lesson_order:req.body.lesson_order||c.lessons.length+1});await c.save();
  res.status(201).json({success:true,lessonId:id(c.lessons[c.lessons.length-1]),message:"Lesson added."});
});
router.post("/courses/:id/enroll",auth,roles("student"),async(req,res)=>{
  const c=await Course.findOne({_id:req.params.id,status:"active"});if(!c)return res.status(404).json({success:false,message:"Active course not found."});
  await Enrollment.updateOne({student_id:req.user.id,course_id:c._id},{$setOnInsert:{student_id:req.user.id,course_id:c._id}},{upsert:true});
  await notify(req.user.id,"Course enrollment","You enrolled in "+c.title,"course");
  res.json({success:true,message:"Course enrollment successful."});
});

// RESOURCES
router.get("/resources",async(req,res)=>{
  const filter={approval_status:"approved"};if(req.query.search)filter.$or=[{title:new RegExp(req.query.search,"i")},{subject:new RegExp(req.query.search,"i")},{description:new RegExp(req.query.search,"i")}];
  const docs=await Resource.find(filter).populate("uploaded_by","name").sort({createdAt:-1});
  res.json({success:true,resources:docs.map(r=>({...r.toObject(),id:id(r),uploaded_by:id(r.uploaded_by),uploader_name:r.uploaded_by?.name||"Teacher",created_at:r.createdAt}))});
});
router.post("/resources",auth,roles("teacher","admin"),upload.single("file"),async(req,res)=>{
  const {title,description,subject,semester,external_url}=req.body;
  if(!title?.trim())return res.status(400).json({success:false,message:"Resource title is required."});
  if(!req.file&&!external_url)return res.status(400).json({success:false,message:"Upload a file or provide a resource link."});
  const ext=req.file?path.extname(req.file.originalname).toLowerCase():"";
  const type={".pdf":"PDF",".doc":"DOC",".docx":"DOC",".ppt":"PPT",".pptx":"PPT",".mp4":"VIDEO"}[ext]|| (external_url?"LINK":"OTHER");
  const r=await Resource.create({title,description,subject,semester,resource_type:type,file_path:req.file?.filename,external_url,uploaded_by:req.user.id,approval_status:req.user.role==="admin"?"approved":"pending"});
  res.status(201).json({success:true,message:"Resource submitted for approval.",resource:r});
});
router.get("/resources/:id/download",async(req,res)=>{
  const r=await Resource.findOne({_id:req.params.id,approval_status:"approved"});if(!r)return res.status(404).json({success:false,message:"Resource not found."});
  if(r.external_url)return res.redirect(r.external_url);
  const p=path.resolve(__dirname,"..","uploads",r.file_path||"");
  if(path.dirname(p)!==path.resolve(__dirname,"..","uploads")||!fs.existsSync(p))return res.status(404).json({success:false,message:"Resource file unavailable."});
  r.download_count++;await r.save();res.download(p);
});
router.delete("/resources/:id",auth,async(req,res)=>{
  const r=await Resource.findById(req.params.id);if(!r)return res.status(404).json({success:false,message:"Resource not found."});
  if(req.user.role!=="admin"&&id(r.uploaded_by)!==req.user.id)return res.status(403).json({success:false,message:"Not your resource."});
  if(r.file_path){const p=path.resolve(__dirname,"..","uploads",r.file_path);if(path.dirname(p)===path.resolve(__dirname,"..","uploads")&&fs.existsSync(p))fs.unlinkSync(p);}
  await Bookmark.deleteMany({resource_id:r._id});await r.deleteOne();res.json({success:true,message:"Resource deleted."});
});


// LEARNING / PROGRESS

// Students see enrolled courses.
// Teachers see courses they created.
// Admins can see all courses.
router.get("/learning", auth, async (req, res) => {
  try {
    if (req.user.role === "student") {
      const enrollments = await Enrollment.find({
        student_id: req.user.id,
        status: { $ne: "cancelled" }
      }).populate({
        path: "course_id",
        populate: {
          path: "teacher_id",
          select: "name"
        }
      });

      const courses = enrollments
        .filter(e => e.course_id)
        .map(e => ({
          id: id(e.course_id),
          course_id: id(e.course_id),
          title: e.course_id.title,
          course_title: e.course_id.title,
          description: e.course_id.description,
          teacher_name: e.course_id.teacher_id?.name || "Teacher",
          progress: e.progress || 0
        }));

      return res.json(courses);
    }

    if (req.user.role === "teacher") {
      const teacherCourses = await Course.find({
        teacher_id: req.user.id
      })
        .populate("teacher_id", "name")
        .sort({ createdAt: -1 });

      const courses = teacherCourses.map(course => ({
        id: id(course),
        course_id: id(course),
        title: course.title,
        course_title: course.title,
        description: course.description,
        teacher_name: course.teacher_id?.name || "You",
        progress: 0
      }));

      return res.json(courses);
    }

    if (req.user.role === "admin") {
      const allCourses = await Course.find()
        .populate("teacher_id", "name")
        .sort({ createdAt: -1 });

      return res.json(allCourses.map(course => ({
        id: id(course),
        course_id: id(course),
        title: course.title,
        course_title: course.title,
        description: course.description,
        teacher_name: course.teacher_id?.name || "Teacher",
        progress: 0
      })));
    }

    return res.status(403).json({
      success: false,
      message: "You do not have permission."
    });

  } catch (error) {
    console.error("My Learning error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load learning courses."
    });
  }
});

router.get("/learning/:courseId", auth, async (req, res) => {
  try {
    const c = await Course.findById(req.params.courseId);

    if (!c) {
      return res.status(404).json({
        success: false,
        message: "Course not found."
      });
    }

    // Teachers can access lessons only in their own courses.
    const isOwner =
      req.user.role === "teacher" &&
      id(c.teacher_id) === req.user.id;

    const isAdmin = req.user.role === "admin";

    const enrollment = await Enrollment.findOne({
      student_id: req.user.id,
      course_id: c._id,
      status: { $ne: "cancelled" }
    });

    if (!enrollment && !isOwner && !isAdmin) {
      return res.status(403).json({
        success: false,
        message: "You are not enrolled in this course."
      });
    }

    const progressRecords = enrollment
      ? await Progress.find({
          student_id: req.user.id,
          course_id: c._id,
          completed: true
        })
      : [];

    const completedIds = new Set(
      progressRecords.map(p => id(p.lesson_id))
    );

    return res.json({
      success: true,
      course: c,
      progress: enrollment?.progress || 0,
      lessons: c.lessons.map(lesson => ({
        ...lesson.toObject(),
        id: id(lesson),
        completed: completedIds.has(id(lesson)),
        is_completed: completedIds.has(id(lesson)) ? 1 : 0
      }))
    });

  } catch (error) {
    console.error("Learning details error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load course lessons."
    });
  }
});

router.put("/learning/:courseId/lessons/:lessonId", auth, async (req, res) => {
  try {
    const c = await Course.findById(req.params.courseId);

    if (!c) {
      return res.status(404).json({
        success: false,
        message: "Course not found."
      });
    }

    if (req.user.role !== "student") {
      return res.status(403).json({
        success: false,
        message: "Only enrolled students can update learning progress."
      });
    }

    const enrollment = await Enrollment.findOne({
      student_id: req.user.id,
      course_id: c._id,
      status: { $ne: "cancelled" }
    });

    if (!enrollment) {
      return res.status(403).json({
        success: false,
        message: "Enroll in this course first."
      });
    }

    const lesson = c.lessons.id(req.params.lessonId);

    if (!lesson) {
      return res.status(404).json({
        success: false,
        message: "Lesson not found."
      });
    }

    await Progress.updateOne(
      {
        student_id: req.user.id,
        course_id: c._id,
        lesson_id: lesson._id
      },
      {
        $set: {
          completed: true,
          last_accessed: new Date(),
          progress_percentage: 100
        }
      },
      { upsert: true }
    );

    const lessonIds = c.lessons.map(item => item._id);

    const done = await Progress.countDocuments({
      student_id: req.user.id,
      course_id: c._id,
      lesson_id: { $in: lessonIds },
      completed: true
    });

    enrollment.progress = c.lessons.length
      ? Math.min(100, Math.round(done / c.lessons.length * 100))
      : 0;

    if (c.lessons.length > 0 && done >= c.lessons.length) {
      enrollment.status = "completed";
    }

    await enrollment.save();

    return res.json({
      success: true,
      message: "Lesson progress saved.",
      progress: enrollment.progress,
      completedLessons: done,
      totalLessons: c.lessons.length,
      courseCompleted: enrollment.status === "completed"
    });

  } catch (error) {
    console.error("Update learning progress error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update learning progress."
    });
  }
});

// BOOKMARKS
router.get("/bookmarks",auth,async(req,res)=>{
  const bs=await Bookmark.find({user_id:req.user.id}).populate("course_id").populate("resource_id");
  res.json(bs.map(b=>({id:id(b),course_id:b.course_id?id(b.course_id):null,resource_id:b.resource_id?id(b.resource_id):null,course_title:b.course_id?.title,resource_title:b.resource_id?.title,title:b.course_id?.title||b.resource_id?.title})));
});
router.post("/bookmarks/course/:id",auth,async(req,res)=>{await Bookmark.updateOne({user_id:req.user.id,course_id:req.params.id},{$setOnInsert:{user_id:req.user.id,course_id:req.params.id}},{upsert:true});res.json({success:true,message:"Course bookmarked."});});
router.post("/bookmarks/resource/:id",auth,async(req,res)=>{await Bookmark.updateOne({user_id:req.user.id,resource_id:req.params.id},{$setOnInsert:{user_id:req.user.id,resource_id:req.params.id}},{upsert:true});res.json({success:true,message:"Resource bookmarked."});});
router.delete("/bookmarks/course/:id",auth,async(req,res)=>{await Bookmark.deleteOne({user_id:req.user.id,course_id:req.params.id});res.json({success:true});});
router.delete("/bookmarks/resource/:id",auth,async(req,res)=>{await Bookmark.deleteOne({user_id:req.user.id,resource_id:req.params.id});res.json({success:true});});

// QUIZZES

// QUIZZES

const isValidQuizId = (value) =>
  /^[a-f\d]{24}$/i.test(String(value || ""));

router.get("/quizzes", auth, async (req, res) => {
  try {
    const quizzes = await Quiz.find().sort({ createdAt: -1 });

    res.json(
      quizzes.map((quiz) => {
        const questions = quiz.questions || [];

        return {
          id: String(quiz._id),
          title: quiz.title,
          description: quiz.description || "",
          question_count: questions.length,
          total_marks: questions.reduce(
            (total, question) => total + Number(question.marks || 1),
            0
          )
        };
      })
    );
  } catch (error) {
    console.error("Get quizzes error:", error);
    res.status(500).json({
      success: false,
      message: "Could not load quizzes."
    });
  }
});

router.post("/quizzes", auth, roles("teacher", "admin"), async (req, res) => {
  try {
    const { title, description, course_id, questions } = req.body;

    if (!title?.trim()) {
      return res.status(400).json({
        success: false,
        message: "Quiz title is required."
      });
    }

    if (!Array.isArray(questions) || questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "At least one question is required."
      });
    }

    for (const question of questions) {
      if (
        !question.question?.trim() ||
        !question.option_a?.trim() ||
        !question.option_b?.trim() ||
        !question.option_c?.trim() ||
        !question.option_d?.trim() ||
        !["A", "B", "C", "D"].includes(
          String(question.correct_answer).toUpperCase()
        )
      ) {
        return res.status(400).json({
          success: false,
          message: "Please complete every question and its four options."
        });
      }
    }

    const quiz = await Quiz.create({
      title: title.trim(),
      description: description || "",
      course_id: course_id || null,
      created_by: req.user.id,
      questions
    });

    res.status(201).json({
      success: true,
      quizId: String(quiz._id),
      message: "Quiz created successfully."
    });
  } catch (error) {
    console.error("Create quiz error:", error);
    res.status(500).json({
      success: false,
      message: "Could not create quiz."
    });
  }
});

router.get("/quizzes/:id/questions", auth, async (req, res) => {
  try {
    if (!isValidQuizId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID."
      });
    }

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found."
      });
    }

    res.json(
      (quiz.questions || []).map((question) => ({
        id: String(question._id),
        question: question.question,
        option_a: question.option_a,
        option_b: question.option_b,
        option_c: question.option_c,
        option_d: question.option_d
      }))
    );
  } catch (error) {
    console.error("Get quiz questions error:", error);
    res.status(500).json({
      success: false,
      message: "Could not load quiz questions."
    });
  }
});

router.post("/quizzes/:id/submit", auth, roles("student", "teacher"), async (req, res) => {
  try {
    if (!isValidQuizId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid quiz ID."
      });
    }

    const quiz = await Quiz.findById(req.params.id);

    if (!quiz) {
      return res.status(404).json({
        success: false,
        message: "Quiz not found."
      });
    }

    const submitted = req.body.answers;

    if (!submitted || typeof submitted !== "object" || Array.isArray(submitted)) {
      return res.status(400).json({
        success: false,
        message: "Please submit your answers."
      });
    }

    const questions = quiz.questions || [];

    if (questions.length === 0) {
      return res.status(400).json({
        success: false,
        message: "This quiz has no questions."
      });
    }

    let score = 0;
    let total = 0;
    let correct = 0;

    questions.forEach((question) => {
      const marks = Number(question.marks || 1);
      total += marks;

      const answer = submitted[String(question._id)];

      if (answer === undefined) return;

      const selected = String(answer).trim().toUpperCase();
      const correctAnswer = String(question.correct_answer).trim().toUpperCase();

      const options = {
        A: question.option_a,
        B: question.option_b,
        C: question.option_c,
        D: question.option_d
      };

      if (
        selected === correctAnswer ||
        selected === String(options[correctAnswer] || "").trim().toUpperCase()
      ) {
        score += marks;
        correct++;
      }
    });

    const result = await QuizResult.create({
      quiz_id: quiz._id,
      student_id: req.user.id,
      score,
      total_marks: total,
      answers: submitted
    });

    res.json({
      success: true,
      score,
      total_marks: total,
      correct_answers: correct,
      result: {
        id: String(result._id),
        score,
        total_marks: total
      }
    });
  } catch (error) {
    console.error("Submit quiz error:", error);
    res.status(500).json({
      success: false,
      message: "Could not submit quiz."
    });
  }
});

router.get("/quizzes/results/my", auth, async (req, res) => {
  try {
    const results = await QuizResult.find({
      student_id: req.user.id
    })
      .populate("quiz_id", "title")
      .sort({ createdAt: -1 });

    res.json(
      results.map((result) => ({
        id: String(result._id),
        quiz_id: result.quiz_id ? String(result.quiz_id._id) : null,
        quiz_title: result.quiz_id?.title || "Quiz unavailable",
        score: result.score,
        total_marks: result.total_marks,
        attempted_at: result.createdAt
      }))
    );
  } catch (error) {
    console.error("Get quiz results error:", error);
    res.status(500).json({
      success: false,
      message: "Could not load quiz results."
    });
  }
});

// DOUBTS
router.get("/doubts",auth,async(req,res)=>{
  const filter=req.user.role==="student"?{student_id:req.user.id}:req.user.role==="teacher"?{$or:[{assigned_teacher_id:req.user.id},{status:"pending"}]}:{};
  const ds=await Doubt.find(filter).populate("student_id","name").populate("assigned_teacher_id","name").sort({createdAt:-1});
  res.json(ds.map(d=>({...d.toObject(),id:id(d),student_id:id(d.student_id),student_name:d.student_id?.name,teacher_name:d.assigned_teacher_id?.name,created_at:d.createdAt})));
});
router.post("/doubts",auth,roles("student"),async(req,res)=>{
  if(!req.body.title?.trim()||!req.body.description?.trim())return res.status(400).json({success:false,message:"Title and description are required."});
  const d=await Doubt.create({student_id:req.user.id,title:req.body.title,description:req.body.description,subject:req.body.subject});res.status(201).json({success:true,doubtId:id(d),message:"Doubt submitted."});
});
router.get("/doubts/:id",auth,async(req,res)=>{
  const d=await Doubt.findById(req.params.id).populate("student_id","name").populate("answers.teacher_id","name");if(!d)return res.status(404).json({success:false,message:"Doubt not found."});
  if(req.user.role==="student"&&id(d.student_id)!==req.user.id)return res.status(403).json({success:false,message:"Not your doubt."});
  res.json({success:true,doubt:{...d.toObject(),id:id(d),student_name:d.student_id?.name,answers:d.answers.map(a=>({...a.toObject(),id:id(a),teacher_name:a.teacher_id?.name})),follow_ups:d.follow_ups.map(f=>({...f.toObject(),id:id(f)}))}});
});
router.post("/doubts/:id/answer",auth,roles("teacher","admin"),async(req,res)=>{
  const d=await Doubt.findById(req.params.id);if(!d)return res.status(404).json({success:false,message:"Doubt not found."});
  if(!req.body.answer?.trim())return res.status(400).json({success:false,message:"Answer is required."});
  d.answers.push({teacher_id:req.user.id,answer:req.body.answer});d.status="answered";await d.save();await notify(d.student_id,"Your doubt was answered",d.title,"doubt");res.json({success:true,message:"Answer submitted."});
});
router.post("/doubts/:id/follow-ups",auth,async(req,res)=>{
  const d=await Doubt.findById(req.params.id);if(!d)return res.status(404).json({success:false,message:"Doubt not found."});
  d.follow_ups.push({user_id:req.user.id,message:req.body.message});await d.save();res.json({success:true,message:"Follow-up added."});
});
router.post("/doubts/answers/:answerId/vote",auth,async(req,res)=>{
  const d=await Doubt.findOne({"answers._id":req.params.answerId});if(!d)return res.status(404).json({success:false,message:"Answer not found."});
  const a=d.answers.id(req.params.answerId);a.votes=a.votes.filter(v=>id(v.user_id)!==req.user.id);a.votes.push({user_id:req.user.id,vote:req.body.vote==="not_helpful"?"not_helpful":"helpful"});await d.save();res.json({success:true});
});
router.patch("/doubts/:id/resolve",auth,async(req,res)=>{
  const d=await Doubt.findById(req.params.id);if(!d)return res.status(404).json({success:false,message:"Doubt not found."});
  if(req.user.role==="student"&&id(d.student_id)!==req.user.id)return res.status(403).json({success:false,message:"Not your doubt."});
  d.status="resolved";await d.save();res.json({success:true,message:"Doubt resolved."});
});

// MESSAGES
router.get("/messages/threads",auth,async(req,res)=>{
  const filter=req.user.role==="student"?{student_id:req.user.id}:req.user.role==="teacher"?{teacher_id:req.user.id}:{};
  const ts=await MessageThread.find(filter).populate("student_id","name").populate("teacher_id","name").sort({updatedAt:-1});
  res.json(ts.map(t=>({id:id(t),student_id:id(t.student_id),teacher_id:id(t.teacher_id),student_name:t.student_id?.name,teacher_name:t.teacher_id?.name,subject:t.subject})));
});
router.post("/messages/threads",auth,roles("student"),async(req,res)=>{
  const teacher=await User.findOne({_id:req.body.teacher_id,role:"teacher"});if(!teacher)return res.status(404).json({success:false,message:"Teacher not found."});
  let t=await MessageThread.findOne({student_id:req.user.id,teacher_id:teacher._id,subject:req.body.subject});
  if(!t)t=await MessageThread.create({student_id:req.user.id,teacher_id:teacher._id,subject:req.body.subject});
  if(req.body.message)await Message.create({thread_id:t._id,sender_id:req.user.id,message:req.body.message});
  res.status(201).json({success:true,threadId:id(t),message:"Conversation started."});
});
router.get("/messages/threads/:id",auth,async(req,res)=>{
  const t=await MessageThread.findById(req.params.id);if(!t)return res.status(404).json({success:false,message:"Conversation not found."});
  if(![id(t.student_id),id(t.teacher_id)].includes(req.user.id)&&req.user.role!=="admin")return res.status(403).json({success:false,message:"Access denied."});
  const ms=await Message.find({thread_id:t._id}).populate("sender_id","name").sort({createdAt:1});
  res.json(ms.map(m=>({id:id(m),sender_id:id(m.sender_id),sender_name:m.sender_id?.name,message:m.message,is_read:m.is_read,sent_at:m.createdAt})));
});
router.post("/messages/threads/:id",auth,async(req,res)=>{
  const t=await MessageThread.findById(req.params.id);if(!t||![id(t.student_id),id(t.teacher_id)].includes(req.user.id))return res.status(404).json({success:false,message:"Conversation not found."});
  if(!req.body.message?.trim())return res.status(400).json({success:false,message:"Message is required."});
  const m=await Message.create({thread_id:t._id,sender_id:req.user.id,message:req.body.message});t.updatedAt=new Date();await t.save();res.status(201).json({success:true,message:m});
});

// NOTIFICATIONS
router.get("/notifications",auth,async(req,res)=>{
  const ns=await Notification.find({user_id:req.user.id}).sort({createdAt:-1});
  res.json({success:true,notifications:ns.map(n=>({id:id(n),title:n.title,message:n.message,type:n.type,is_read:n.is_read,created_at:n.createdAt}))});
});
router.patch("/notifications/:id/read",auth,async(req,res)=>{await Notification.updateOne({_id:req.params.id,user_id:req.user.id},{$set:{is_read:true}});res.json({success:true});});
router.patch("/notifications/read-all",auth,async(req,res)=>{await Notification.updateMany({user_id:req.user.id},{$set:{is_read:true}});res.json({success:true});});
router.delete("/notifications/:id",auth,async(req,res)=>{await Notification.deleteOne({_id:req.params.id,user_id:req.user.id});res.json({success:true});});

// CERTIFICATES
router.get("/certificates",auth,async(req,res)=>{
  const filter=req.user.role==="student"?{student_id:req.user.id}:req.user.role==="teacher"?{}:{};
  const cs=await Certificate.find(filter).populate("course_id","title").populate("student_id","name").sort({createdAt:-1});
  res.json({success:true,certificates:cs.map(c=>({id:id(c),course_id:id(c.course_id),course_title:c.course_id?.title,student_name:c.student_id?.name,certificate_code:c.certificate_code,issued_at:c.createdAt}))});
});
router.post("/certificates/issue/:courseId",auth,roles("student"),async(req,res)=>{
  const e=await Enrollment.findOne({student_id:req.user.id,course_id:req.params.courseId});if(!e)return res.status(403).json({success:false,message:"Enroll in the course before requesting a certificate."});
  const c=await Course.findById(req.params.courseId);if(!c)return res.status(404).json({success:false,message:"Course not found."});
  const lessonIds=c.lessons.map(item=>item._id);
  const done=lessonIds.length?await Progress.countDocuments({student_id:req.user.id,course_id:c._id,lesson_id:{$in:lessonIds},completed:true}):0;
  if(!lessonIds.length || done<lessonIds.length)return res.status(403).json({success:false,message:"Complete every course lesson before requesting a certificate."});
  e.progress=100;e.status="completed";await e.save();
  const cert=await Certificate.findOneAndUpdate({student_id:req.user.id,course_id:req.params.courseId},{$setOnInsert:{student_id:req.user.id,course_id:req.params.courseId,certificate_code:crypto.randomBytes(6).toString("hex").toUpperCase()}},{upsert:true,new:true});
  res.json({success:true,certificate:cert,message:"Certificate issued."});
});

// FEEDBACK
router.post("/feedback",auth,async(req,res)=>{
  if(!req.body.message?.trim())return res.status(400).json({success:false,message:"Feedback message is required."});
  await Feedback.create({user_id:req.user.id,subject:req.body.subject,message:req.body.message,rating:req.body.rating});res.status(201).json({success:true,message:"Thank you for your feedback."});
});

// ADMIN
router.get("/admin/stats",auth,roles("admin"),async(req,res)=>{
  const [totalUsers,students,teachers,courses,resources,pendingResources]=await Promise.all([
    User.countDocuments(),User.countDocuments({role:"student"}),User.countDocuments({role:"teacher"}),Course.countDocuments(),Resource.countDocuments(),Resource.countDocuments({approval_status:"pending"})
  ]);
  const enrollments=await Enrollment.countDocuments();const pendingDoubts=await Doubt.countDocuments({status:"pending"});res.json({users:totalUsers,students,teachers,courses,resources,enrollments,pendingDoubts});
});
router.get("/admin/users",auth,roles("admin"),async(req,res)=>{
  const us=await User.find().select("-password").sort({createdAt:-1});res.json(us.map(publicUser));
});


router.patch("/admin/users/:id", auth, roles("admin"), async (req, res) => {
  try {
    const { role, isActive } = req.body;

    // Validate MongoDB user ID
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid user ID."
      });
    }

    // Check whether any changes were provided
    if (role === undefined && isActive === undefined) {
      return res.status(400).json({
        success: false,
        message: "No changes provided."
      });
    }

    // Validate role
    if (
      role !== undefined &&
      !["student", "teacher", "admin"].includes(role)
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid user role."
      });
    }

    // Validate account status
    if (
      isActive !== undefined &&
      typeof isActive !== "boolean"
    ) {
      return res.status(400).json({
        success: false,
        message: "Invalid account status."
      });
    }

    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found."
      });
    }

    // Prevent admin from changing their own account here
    if (user._id.toString() === req.user.id) {
      return res.status(403).json({
        success: false,
        message: "You cannot change your own admin account here."
      });
    }

    // Prevent removal of the last active admin
    const removingAdmin =
      user.role === "admin" &&
      (
        (role !== undefined && role !== "admin") ||
        isActive === false
      );

    if (removingAdmin) {
      const activeAdmins = await User.countDocuments({
        role: "admin",
        isActive: { $ne: false }
      });

      if (activeAdmins <= 1) {
        return res.status(400).json({
          success: false,
          message: "Cannot remove or deactivate the last active admin."
        });
      }
    }

    if (role !== undefined) {
      user.role = role;
    }

    if (isActive !== undefined) {
      user.isActive = isActive;
    }

    await user.save();

    return res.json({
      success: true,
      message: "User updated successfully.",
      user: publicUser(user)
    });

  } catch (error) {
    console.error("Admin user update error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to update user."
    });
  }
});

router.get("/admin/resources/pending",auth,roles("admin"),async(req,res)=>{
  const rs=await Resource.find({approval_status:"pending"}).populate("uploaded_by","name");res.json(rs.map(r=>({...r.toObject(),id:id(r),uploader_name:r.uploaded_by?.name})));
});
router.patch("/admin/resources/:id/approval",auth,roles("admin"),async(req,res)=>{
  const status=(req.body.status==="approved"||req.body.approved===true)?"approved":"rejected";const r=await Resource.findByIdAndUpdate(req.params.id,{approval_status:status},{new:true});if(!r)return res.status(404).json({success:false,message:"Resource not found."});
  await notify(r.uploaded_by,"Resource review",`Your resource "${r.title}" was ${status}.`,"resource");res.json({success:true,message:`Resource ${status}.`});
});

// CHATBOT

// ================= CHATBOT =================

router.post("/chatbot/ask", auth, async (req, res) => {
  try {
    const message = String(req.body.message || "").trim();

    if (!message) {
      return res.status(400).json({
        success: false,
        message: "Please enter a question."
      });
    }

    if (message.length > 4000) {
      return res.status(400).json({
        success: false,
        message: "Question must be under 4000 characters."
      });
    }

    const apiKey = process.env.OPENAI_API_KEY;
    const model = process.env.AI_MODEL || "gpt-4o-mini";

    if (!apiKey || apiKey === "your_actual_api_key") {
      return res.status(503).json({
        success: false,
        message: "AI service is not configured. Add a valid OPENAI_API_KEY to backend/.env."
      });
    }

    const history = Array.isArray(req.body.history)
      ? req.body.history.slice(-8)
      : [];

    const safeHistory = history
      .filter(item =>
        item &&
        ["user", "assistant"].includes(item.role) &&
        typeof item.content === "string"
      )
      .map(item => ({
        role: item.role,
        content: item.content.slice(0, 4000)
      }));

    const systemPrompt = `
You are LearnShare AI, a helpful educational assistant
for engineering and computer science students.

Your knowledge areas include:

1. C and C++ programming
2. Java and Python programming
3. HTML, CSS and JavaScript
4. React, Node.js and Express
5. MongoDB, MySQL and DBMS
6. Data Structures and Algorithms
7. Operating Systems
8. Computer Networks
9. Software Engineering
10. Artificial Intelligence and Machine Learning
11. College mini-projects and major projects
12. Project documentation and presentations
13. Debugging and programming errors

Instructions:
- Answer questions from all educational and technology topics.
- Do not restrict answers to LearnShare platform topics.
- Explain concepts in simple student-friendly English.
- For programming questions, provide working code and explain it.
- Give examples whenever useful.
- For project questions, explain objectives, modules,
  technologies, architecture and implementation steps.
- For academic questions, organize answers using headings
  and numbered points.
- If a question is unclear, ask for clarification.
- Never pretend that code has been tested if it has not.
- Keep answers relevant to the student's question.
`;

    const response = await axios.post(
      "https://api.openai.com/v1/chat/completions",
      {
        model,
        messages: [
          {
            role: "system",
            content: systemPrompt
          },
          ...safeHistory,
          {
            role: "user",
            content: message
          }
        ],
        temperature: 0.5,
        max_tokens: 1500
      },
      {
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json"
        },
        timeout: 60000
      }
    );

    const reply =
      response.data.choices?.[0]?.message?.content?.trim();

    if (!reply) {
      return res.status(502).json({
        success: false,
        message: "AI returned an empty answer. Please try again."
      });
    }

    return res.json({
      success: true,
      reply
    });

  } catch (error) {
    console.error(
      "LearnShare AI error:",
      error.response?.data?.error?.message || error.message
    );

    const status = error.response?.status;

    if (status === 401) {
      return res.status(502).json({
        success: false,
        message: "Invalid OpenAI API key. Check your backend/.env configuration."
      });
    }

    if (status === 429) {
      return res.status(503).json({
        success: false,
        message: "AI usage limit or quota reached. Check your API billing and limits."
      });
    }

    return res.status(502).json({
      success: false,
      message: "Unable to get an AI answer. Check the backend terminal for details."
    });
  }
});
module.exports=router;

