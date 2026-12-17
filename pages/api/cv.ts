import type { NextApiRequest, NextApiResponse } from "next";
import PDFDocument from "pdfkit";
import { experience, education } from "../../data/experience";

export default function handler(req: NextApiRequest, res: NextApiResponse) {
  res.setHeader("Content-Type", "application/pdf");
  res.setHeader("Content-Disposition", 'attachment; filename="Muiez_Arif_CV.pdf"');

  const doc = new PDFDocument({
    size: "A4",
    margin: 50,
    info: {
      Title: "Muiez Arif - CV",
      Author: "Muiez Arif",
    },
  });

  doc.pipe(res);

  // Helpers
  const line = () => {
    doc
      .moveTo(50, doc.y)
      .lineTo(545, doc.y)
      .lineWidth(1)
      .strokeColor("#D1D5DB")
      .stroke();
  };

  const sectionTitle = (title: string) => {
    doc.moveDown(1.0);
    doc.font("Helvetica-Bold").fontSize(12).fillColor("#111827").text(title.toUpperCase());
    doc.moveDown(0.3);
    line();
    doc.moveDown(0.6);
  };

  // Header
  doc.font("Helvetica-Bold").fontSize(22).fillColor("#111827").text("Muiez Arif");
  doc.moveDown(0.25);
  doc.font("Helvetica").fontSize(11).fillColor("#374151").text("Software Engineer (Full Stack / MERN / Mobile)");
  doc.moveDown(0.6);

  // Contact row (edit these if needed)
  doc
    .font("Helvetica")
    .fontSize(10)
    .fillColor("#111827")
    .text("Email: muiezarifwork1@gmail.com   |   WhatsApp: +92 337 6101223   |   Website: muiezarif.com");

  doc.moveDown(0.8);
  line();

  // Summary
  sectionTitle("Summary");
  doc
    .font("Helvetica")
    .fontSize(10.5)
    .fillColor("#111827")
    .text(
      "Full Stack Software Engineer with strong experience in building modern web and mobile products using Node.js, React, Next.js, React Native, Laravel, Django, Python, Postgres, SQL and MongoDB. Skilled in shipping production features, improving performance, and delivering scalable systems end-to-end.",
      { lineGap: 3 }
    );

  // Skills
  sectionTitle("Core Skills");
  doc
    .font("Helvetica")
    .fontSize(10.5)
    .fillColor("#111827")
    .text(
      "Node.js • React.js • Next.js • Laravel • Django • Python • MongoDB • REST APIs • Admin Dashboards • React Native • TypeScript • Production Debugging • Performance & Reliability",
      { lineGap: 3 }
    );

  // Experience
  sectionTitle("Experience");
  experience.forEach((job) => {
    // Title + period
    doc.font("Helvetica-Bold").fontSize(11).fillColor("#111827").text(job.roles ? job.company : job.title, { continued: true });
    doc.font("Helvetica").fontSize(10).fillColor("#374151").text(`   |   ${job.period}`);

    // Company, type, location
    const meta = [job.roles ? null : job.company, job.type, job.location].filter(Boolean).join("  |  ");
    doc.font("Helvetica").fontSize(10.5).fillColor("#111827").text(meta);

    if (job.roles) {
      doc.moveDown(0.2);
      job.roles.forEach((r) => {
        doc.font("Helvetica").fontSize(10).fillColor("#374151").text(`${r.title}${r.type ? `, ${r.type}` : ""}   (${r.period})`, { indent: 12 });
      });
    }

    if (job.description) {
      doc.moveDown(0.25);
      doc.font("Helvetica").fontSize(10).fillColor("#374151").text(job.description, { lineGap: 2 });
    }

    if (job.points.length) {
      doc.moveDown(0.35);
      doc.font("Helvetica").fontSize(10).fillColor("#111827");
      job.points.forEach((p) => doc.text(`• ${p}`, { indent: 12, lineGap: 2 }));
    }

    doc.moveDown(0.8);
  });

  // Education
  sectionTitle("Education");
  doc
    .font("Helvetica-Bold")
    .fontSize(11)
    .fillColor("#111827")
    .text(education.degree);
  doc.font("Helvetica").fontSize(10.5).fillColor("#374151").text(`${education.school} | ${education.period}`);

  doc.end();
}
