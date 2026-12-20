
require("dotenv").config({
  path: require("path").join(__dirname, ".env")
});
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");
const PDFDocument = require("pdfkit");
const pptxgen = require("pptxgenjs");

const { User, Resource } = require("./models");

const uploadDir = path.join(__dirname, "uploads");
const contentDir = path.join(__dirname, "content");

if (!process.env.MONGODB_URI) {
  console.error("ERROR: MONGODB_URI is missing from backend/.env");
  process.exit(1);
}

fs.mkdirSync(uploadDir, { recursive: true });

function safeName(value) {
  return String(value || "subject")
    .replace(/[<>:"/\\|?*]/g, "")
    .replace(/\s+/g, "_")
    .slice(0, 80);
}

function clean(value) {
  if (value === null || value === undefined) return "";
  if (Array.isArray(value)) return value.map(clean).filter(Boolean).join("\n");
  if (typeof value === "object") {
    return Object.entries(value)
      .map(([key, val]) => `${key}: ${clean(val)}`)
      .join("\n");
  }
  return String(value).trim();
}

function addPdfHeading(doc, text) {
  doc.moveDown(0.7);
  doc.font("Helvetica-Bold").fontSize(16).fillColor("#172554").text(text);
  doc.moveDown(0.3);
}

function addPdfBody(doc, text) {
  if (!clean(text)) return;
  doc.font("Helvetica").fontSize(10.5).fillColor("#1E293B")
    .text(clean(text), { lineGap: 4, paragraphGap: 5 });
  doc.moveDown(0.3);
}

function addPdfCode(doc, code) {
  if (!clean(code)) return;

  doc.moveDown(0.3);
  doc.font("Courier").fontSize(8.5).fillColor("#0F172A")
    .text(clean(code), {
      width: 490,
      lineGap: 2
    });
  doc.moveDown(0.4);
}

function createPdf(material, filePath) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({
      size: "A4",
      margins: { top: 48, bottom: 48, left: 50, right: 50 },
      bufferPages: true
    });

    const stream = fs.createWriteStream(filePath);
    doc.pipe(stream);

    // Cover page
    doc.rect(0, 0, 595, 842).fill("#172554");

    doc.fillColor("#FFFFFF")
      .font("Helvetica-Bold")
      .fontSize(30)
      .text(material.subject, 55, 210, {
        width: 485,
        align: "center"
      });

    doc.font("Helvetica")
      .fontSize(17)
      .text("Complete Study Notes", 55, 275, {
        width: 485,
        align: "center"
      });

    doc.fontSize(12)
      .text("Chapter explanations | Examples | Outputs | Practice | Exam Questions",
        65, 340, {
          width: 465,
          align: "center"
        });

    doc.fontSize(14)
      .text("LearnShare - Free Education Platform", 55, 700, {
        width: 485,
        align: "center"
      });

    // Introduction
    doc.addPage();

    addPdfHeading(doc, "About This Subject");
    addPdfBody(doc, material.description);

    addPdfHeading(doc, "Complete Syllabus");

    (material.syllabus || []).forEach((item, index) => {
      addPdfBody(doc, `${index + 1}. ${clean(item)}`);
    });

    // Chapters
    material.chapters.forEach((chapter, chapterIndex) => {
      doc.addPage();

      addPdfHeading(
        doc,
        `Chapter ${chapterIndex + 1}: ${clean(chapter.title)}`
      );

      const topics = Array.isArray(chapter.topics)
        ? chapter.topics
        : [];

      topics.forEach((topic, topicIndex) => {
        addPdfHeading(
          doc,
          `${chapterIndex + 1}.${topicIndex + 1} ${clean(topic.title)}`
        );

        addPdfBody(doc, topic.explanation);

        if (topic.keyPoints && topic.keyPoints.length) {
          doc.font("Helvetica-Bold")
            .fontSize(11)
            .fillColor("#172554")
            .text("Important Points");

          topic.keyPoints.forEach(point => {
            addPdfBody(doc, `• ${clean(point)}`);
          });
        }

        if (topic.syntax) {
          addPdfHeading(doc, "Syntax");
          addPdfCode(doc, topic.syntax);
        }

        if (topic.example) {
          addPdfHeading(doc, "Program / Example");
          addPdfCode(doc, topic.example);
        }

        if (topic.output) {
          addPdfHeading(doc, "Expected Output");
          addPdfCode(doc, topic.output);
        }
      });

      if (chapter.practice && chapter.practice.length) {
        addPdfHeading(doc, "Chapter Practice Questions");

        chapter.practice.forEach((question, index) => {
          addPdfBody(doc, `${index + 1}. ${clean(question)}`);
        });
      }
    });

    // Important exam questions
    if (material.importantQuestions?.length) {
      doc.addPage();
      addPdfHeading(doc, "Important Exam Questions and Answers");

      material.importantQuestions.forEach((item, index) => {
        if (typeof item === "string") {
          addPdfBody(doc, `${index + 1}. ${item}`);
        } else {
          addPdfHeading(
            doc,
            `Question ${index + 1}: ${clean(
              item.question || item.title || item.q
            )}`
          );

          addPdfBody(
            doc,
            `Answer:\n${clean(item.answer || item.solution || item.a)}`
          );
        }
      });
    }

    // Page numbers
    const range = doc.bufferedPageRange();

    for (let i = 1; i < range.count; i++) {
      doc.switchToPage(i);

      doc.font("Helvetica")
        .fontSize(8)
        .fillColor("#64748B")
        .text(
          `LearnShare | ${material.subject} | Page ${i + 1}`,
          50,
          810,
          { width: 495, align: "center" }
        );
    }

    doc.end();

    stream.on("finish", resolve);
    stream.on("error", reject);
  });
}

function addSlideFooter(slide, subject, page) {
  slide.addText(
    `LearnShare | ${subject} | ${page}`,
    {
      x: 0.6,
      y: 7.12,
      w: 12,
      h: 0.2,
      fontSize: 8,
      color: "64748B",
      align: "right"
    }
  );
}

function addSlideTitle(slide, title) {
  slide.background = { color: "F8FAFC" };

  slide.addText(title, {
    x: 0.55,
    y: 0.35,
    w: 12.2,
    h: 0.65,
    fontSize: 23,
    bold: true,
    color: "172554",
    breakLine: false,
    fit: "shrink"
  });

  slide.addShape("line", {
    x: 0.6,
    y: 1.12,
    w: 12,
    h: 0,
    line: { color: "CBD5E1", width: 1 }
  });
}

function addSlideText(slide, text, options = {}) {
  if (!clean(text)) return;

  slide.addText(clean(text), {
    x: options.x ?? 0.75,
    y: options.y ?? 1.35,
    w: options.w ?? 11.8,
    h: options.h ?? 5.3,
    fontSize: options.fontSize ?? 15,
    color: options.color ?? "1E293B",
    breakLine: false,
    valign: "top",
    margin: 0.12,
    fit: "shrink",
    paraSpaceAfterPt: 8
  });
}

async function createPowerPoint(material, filePath) {
  const pptx = new pptxgen();

  pptx.layout = "LAYOUT_WIDE";
  pptx.author = "LearnShare";
  pptx.subject = material.subject;
  pptx.title = `${material.subject} - Complete Presentation`;
  pptx.company = "LearnShare";
  pptx.lang = "en-US";

  // Cover slide
  const cover = pptx.addSlide();
  cover.background = { color: "172554" };

  cover.addText(material.subject, {
    x: 0.7,
    y: 1.7,
    w: 11.9,
    h: 1.1,
    fontSize: 34,
    bold: true,
    color: "FFFFFF",
    align: "center",
    fit: "shrink"
  });

  cover.addText("Complete Subject Presentation", {
    x: 1,
    y: 3,
    w: 11.3,
    h: 0.7,
    fontSize: 21,
    color: "DBEAFE",
    align: "center"
  });

  cover.addText("LearnShare - Free Education Platform", {
    x: 1,
    y: 6.3,
    w: 11.3,
    h: 0.4,
    fontSize: 13,
    color: "FFFFFF",
    align: "center"
  });

  let page = 2;

  // Subject overview
  let slide = pptx.addSlide();
  addSlideTitle(slide, "Subject Overview");
  addSlideText(slide, material.description, {
    y: 1.5,
    h: 2
  });

  addSlideText(
    slide,
    "Complete Syllabus\n\n" +
    (material.syllabus || [])
      .map((item, index) => `${index + 1}. ${clean(item)}`)
      .join("\n"),
    {
      y: 3.2,
      h: 3.4,
      fontSize: 15
    }
  );

  addSlideFooter(slide, material.subject, page++);

  // Chapter and topic slides
  material.chapters.forEach((chapter, chapterIndex) => {
    slide = pptx.addSlide();
    addSlideTitle(
      slide,
      `Chapter ${chapterIndex + 1}: ${clean(chapter.title)}`
    );

    const topics = Array.isArray(chapter.topics)
      ? chapter.topics
      : [];

    addSlideText(
      slide,
      "Topics Covered\n\n" +
      topics.map((topic, index) =>
        `${index + 1}. ${clean(topic.title)}`
      ).join("\n"),
      { h: 5.3, fontSize: 17 }
    );

    addSlideFooter(slide, material.subject, page++);

    topics.forEach((topic, topicIndex) => {
      slide = pptx.addSlide();

      addSlideTitle(
        slide,
        `${chapterIndex + 1}.${topicIndex + 1} ${clean(topic.title)}`
      );

      addSlideText(slide, topic.explanation, {
        y: 1.35,
        h: 2.6,
        fontSize: 15
      });

      if (topic.keyPoints?.length) {
        addSlideText(
          slide,
          "Important Points\n\n" +
          topic.keyPoints.map(point => `• ${clean(point)}`).join("\n"),
          {
            y: 4.05,
            h: 2.5,
            fontSize: 13
          }
        );
      }

      addSlideFooter(slide, material.subject, page++);

      if (topic.syntax || topic.example || topic.output) {
        slide = pptx.addSlide();
        addSlideTitle(slide, `${clean(topic.title)} - Syntax and Example`);

        let content = "";

        if (topic.syntax) {
          content += `SYNTAX\n${clean(topic.syntax)}\n\n`;
        }

        if (topic.example) {
          content += `PROGRAM / EXAMPLE\n${clean(topic.example)}\n\n`;
        }

        if (topic.output) {
          content += `EXPECTED OUTPUT\n${clean(topic.output)}`;
        }

        addSlideText(slide, content, {
          y: 1.35,
          h: 5.4,
          fontSize: 12,
          color: "0F172A"
        });

        addSlideFooter(slide, material.subject, page++);
      }
    });

    if (chapter.practice?.length) {
      slide = pptx.addSlide();
      addSlideTitle(slide, `${clean(chapter.title)} - Practice`);

      addSlideText(
        slide,
        chapter.practice.map((question, index) =>
          `${index + 1}. ${clean(question)}`
        ).join("\n\n"),
        { fontSize: 16 }
      );

      addSlideFooter(slide, material.subject, page++);
    }
  });

  // Exam questions
  if (material.importantQuestions?.length) {
    slide = pptx.addSlide();
    addSlideTitle(slide, "Important Exam Questions");

    addSlideText(
      slide,
      material.importantQuestions.map((item, index) => {
        if (typeof item === "string") {
          return `${index + 1}. ${item}`;
        }

        return `${index + 1}. ${clean(
          item.question || item.title || item.q
        )}\nAnswer: ${clean(
          item.answer || item.solution || item.a
        )}`;
      }).join("\n\n"),
      { fontSize: 12 }
    );

    addSlideFooter(slide, material.subject, page++);
  }

  await pptx.writeFile({ fileName: filePath });
}

function loadMaterials() {
  const files = fs.readdirSync(contentDir)
    .filter(file => file.endsWith(".js"))
    .sort();

  const materials = [];

  for (const file of files) {
    const fullPath = path.join(contentDir, file);

    try {
      delete require.cache[require.resolve(fullPath)];

      const material = require(fullPath);

      if (
        material &&
        material.subject &&
        Array.isArray(material.chapters) &&
        material.chapters.length > 0
      ) {
        materials.push(material);
        console.log(
          `Loaded: ${material.subject} (${material.chapters.length} chapters)`
        );
      } else {
        console.warn(`Skipped invalid content module: ${file}`);
      }
    } catch (error) {
      console.error(`Could not load ${file}: ${error.message}`);
    }
  }

  return materials;
}

async function main() {
  try {
    const materials = loadMaterials();

    if (materials.length === 0) {
      throw new Error("No valid subject modules found in backend/content.");
    }

    console.log(`\nTotal subject modules loaded: ${materials.length}`);

    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Connected to MongoDB.");

    const teacher = await User.findOne({
      email: "teacher@learnshare.demo"
    });

    if (!teacher) {
      throw new Error(
        "Demo teacher not found. Check whether the teacher account exists."
      );
    }

    let pdfCount = 0;
    let pptCount = 0;

    for (const material of materials) {
      const subject = clean(material.subject);
      const baseName = safeName(subject);

      const pdfName = `${baseName}_Complete_Study_Notes.pdf`;
      const pptName = `${baseName}_Complete_Presentation.pptx`;

      console.log(`\nGenerating: ${subject}`);
      console.log(`Chapters: ${material.chapters.length}`);

      const pdfPath = path.join(uploadDir, pdfName);
      const pptPath = path.join(uploadDir, pptName);

      await createPdf(material, pdfPath);
      console.log(`PDF created: ${pdfName}`);
      pdfCount++;

      await createPowerPoint(material, pptPath);
      console.log(`PowerPoint created: ${pptName}`);
      pptCount++;

      await Resource.findOneAndUpdate(
        {
          title: `${subject} - Complete Study Notes`,
          uploaded_by: teacher._id
        },
        {
          $set: {
            description: `Chapter-wise ${subject} notes with explanations, examples, outputs, practice exercises and exam questions.`,
            subject,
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
          title: `${subject} - Complete Presentation`,
          uploaded_by: teacher._id
        },
        {
          $set: {
            description: `Chapter-wise ${subject} PowerPoint presentation with explanations, examples, outputs and practice questions.`,
            subject,
            resource_type: "PPT",
            file_path: pptName,
            external_url: null,
            uploaded_by: teacher._id,
            approval_status: "approved"
          }
        },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }

    console.log("\n==================================");
    console.log("LEARNING MATERIAL GENERATION DONE");
    console.log(`Subjects processed: ${materials.length}`);
    console.log(`PDF files created: ${pdfCount}`);
    console.log(`PowerPoint files created: ${pptCount}`);
    console.log(`Saved inside: ${uploadDir}`);
    console.log("==================================");
  } catch (error) {
    console.error("\nGeneration failed:", error);
    process.exitCode = 1;
  } finally {
    if (mongoose.connection.readyState !== 0) {
      await mongoose.disconnect();
    }
  }
}

main();
