require("dotenv").config();

const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const PDFDocument = require("pdfkit");
const pptxgen = require("pptxgenjs");

const { User, Course, Resource } = require("./models");

const uploadDir = path.join(__dirname, "uploads");

if (!process.env.MONGODB_URI) {
  console.error("ERROR: MONGODB_URI is missing from backend/.env");
  process.exit(1);
}

fs.mkdirSync(uploadDir, { recursive: true });

function safeName(value) {
  return String(value || "course")
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, "_")
    .slice(0, 80);
}

function cleanText(value) {
  return String(value || "").trim();
}

function createPdf(course, filePath) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(filePath);

    doc.pipe(stream);

    doc.fontSize(22).font("Helvetica-Bold")
      .text(course.title || "Learning Notes", { align: "center" });

    doc.moveDown();
    doc.fontSize(12).font("Helvetica")
      .text(`Subject: ${course.subject || course.title || "General"}`);
    doc.text(`Level: ${course.level || "Beginner"}`);
    doc.text(`Language: ${course.language || "English"}`);

    doc.moveDown();
    doc.fontSize(16).font("Helvetica-Bold").text("Course Overview");
    doc.moveDown(0.5);
    doc.fontSize(11).font("Helvetica")
      .text(cleanText(course.description) || "Course study material.");

    const lessons = Array.isArray(course.lessons) ? course.lessons : [];

    if (lessons.length === 0) {
      doc.moveDown();
      doc.fontSize(12).text(
        "Lesson content will be added by the teacher."
      );
    }

    lessons.forEach((lesson, index) => {
      doc.addPage();

      doc.fontSize(17).font("Helvetica-Bold")
        .text(`Chapter ${index + 1}: ${cleanText(lesson.title) || "Lesson"}`);

      doc.moveDown();
      doc.fontSize(11).font("Helvetica")
        .text(cleanText(lesson.description) || "Chapter description.");

      doc.moveDown();
      doc.fontSize(14).font("Helvetica-Bold").text("Explanation");
      doc.moveDown(0.5);
      doc.fontSize(11).font("Helvetica")
        .text(cleanText(lesson.content) || "Content will be updated soon.", {
          lineGap: 4
        });
    });

    doc.end();

    stream.on("finish", resolve);
    stream.on("error", reject);
  });
}

async function createPowerPoint(course, filePath) {
  const pptx = new pptxgen();

  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "LearnShare";
  pptx.subject = course.subject || course.title;
  pptx.title = course.title;
  pptx.company = "LearnShare";

  const titleSlide = pptx.addSlide();
  titleSlide.background = { color: "172554" };
  titleSlide.addText(course.title || "LearnShare Course", {
    x: 0.7, y: 1.5, w: 11, h: 1,
    fontSize: 28, bold: true, color: "FFFFFF",
    align: "center"
  });
  titleSlide.addText(
    cleanText(course.description) || "Course presentation",
    {
      x: 1, y: 2.8, w: 10.3, h: 1.2,
      fontSize: 17, color: "E0E7FF",
      align: "center", breakLine: false
    }
  );
  titleSlide.addText("LearnShare - Free Education Platform", {
    x: 1, y: 6.4, w: 10.3, h: 0.4,
    fontSize: 12, color: "FFFFFF", align: "center"
  });

  const lessons = Array.isArray(course.lessons) ? course.lessons : [];

  if (lessons.length === 0) {
    const slide = pptx.addSlide();
    slide.addText("Course Lessons", {
      x: 0.6, y: 0.5, w: 12, h: 0.6,
      fontSize: 24, bold: true
    });
    slide.addText("Lesson content will be added by the teacher.", {
      x: 0.8, y: 1.5, w: 11.5, h: 2,
      fontSize: 18, breakLine: false
    });
  }

  lessons.forEach((lesson, index) => {
    const slide = pptx.addSlide();

    slide.addText(`Chapter ${index + 1}: ${cleanText(lesson.title) || "Lesson"}`, {
      x: 0.6, y: 0.4, w: 12, h: 0.8,
      fontSize: 24, bold: true, color: "172554"
    });

    slide.addText(cleanText(lesson.description) || "Chapter description.", {
      x: 0.8, y: 1.5, w: 11.5, h: 1,
      fontSize: 16, color: "334155",
      breakLine: false, valign: "top"
    });

    slide.addText(cleanText(lesson.content) || "Content will be updated soon.", {
      x: 0.8, y: 2.7, w: 11.5, h: 3.8,
      fontSize: 14, color: "1E293B",
      breakLine: false, valign: "top",
      fit: "shrink"
    });

    slide.addText("LearnShare Study Material", {
      x: 0.8, y: 7.0, w: 11.5, h: 0.25,
      fontSize: 9, color: "64748B", align: "right"
    });
  });

  await pptx.writeFile({ fileName: filePath });
}

async function main() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB.");

    const teacher = await User.findOne({
      email: "teacher@learnshare.demo"
    });

    if (!teacher) {
      throw new Error(
        "Demo teacher not found. Please check whether your teacher account exists."
      );
    }

    const courses = await Course.find({ status: "active" }).sort({
      title: 1
    });

    if (courses.length === 0) {
      console.log("No active courses found in the database.");
      return;
    }

    console.log(`Found ${courses.length} active courses.`);

    let pdfCount = 0;
    let pptCount = 0;

    for (const course of courses) {
      const baseName = safeName(course.title);
      const pdfName = `${baseName}_Study_Notes.pdf`;
      const pptName = `${baseName}_Presentation.pptx`;

      const pdfPath = path.join(uploadDir, pdfName);
      const pptPath = path.join(uploadDir, pptName);

      console.log(`\nCreating materials for: ${course.title}`);

      await createPdf(course, pdfPath);
      await createPowerPoint(course, pptPath);

      await Resource.findOneAndUpdate(
        {
          title: `${course.title} - Study Notes`,
          uploaded_by: teacher._id
        },
        {
          $set: {
            description: `PDF study notes for ${course.title}.`,
            subject: course.subject || course.title,
            resource_type: "PDF",
            file_path: pdfName,
            external_url: null,
            uploaded_by: teacher._id,
            approval_status: "approved"
          }
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );

      await Resource.findOneAndUpdate(
        {
          title: `${course.title} - Presentation`,
          uploaded_by: teacher._id
        },
        {
          $set: {
            description: `PowerPoint presentation for ${course.title}.`,
            subject: course.subject || course.title,
            resource_type: "PPT",
            file_path: pptName,
            external_url: null,
            uploaded_by: teacher._id,
            approval_status: "approved"
          }
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );

      pdfCount++;
      pptCount++;

      console.log("Created PDF and PowerPoint.");
    }

    console.log("\n--------------------------------");
    console.log("LEARNING MATERIAL GENERATION DONE");
    console.log(`Courses processed: ${courses.length}`);
    console.log(`PDF files created: ${pdfCount}`);
    console.log(`PowerPoint files created: ${pptCount}`);
    console.log(`Saved inside: ${uploadDir}`);
    console.log("--------------------------------");
  } catch (error) {
    console.error("\nGeneration failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

main();