// Builds the CV as a Word file in the portfolio style (white, navy, brass, sand; serif headings).
// Public version (no phone number):  node cv/build.cjs            -> public/Tomasz_Grzeskowiak_CV.docx
// Private copy with a phone number:  node cv/build.cjs --phone "+45 ..." --out C:\path\to\folder
// Then make the PDF with Word:      powershell -ExecutionPolicy Bypass -File cv/to-pdf.ps1 public/Tomasz_Grzeskowiak_CV.docx
const fs = require("fs");
const path = require("path");
const {
  Document, Packer, Paragraph, TextRun, ImageRun, Table, TableRow, TableCell, WidthType, BorderStyle,
  AlignmentType, TabStopType, LevelFormat, VerticalAlign, ExternalHyperlink, ShadingType,
} = require("docx");

const arg = (name) => { const i = process.argv.indexOf(name); return i > -1 ? process.argv[i + 1] : undefined; };
const PHONE = arg("--phone");
const OUT = arg("--out") || path.join(__dirname, "..", "public");
const NAME = "Tomasz_Grzeskowiak_CV.docx";
const NAVY = "1D2230", BRASS = "A4885F", BRASS_D = "7D6340", MUTED = "525866", SAND = "E2D8CA", SAND_BG = "F7F3EE";
const SERIF = "Georgia", SANS = "Calibri";
const W = 11906, M = 1000, CW = W - 2 * M; // A4 width, margins, content width (DXA)

const none = { style: BorderStyle.NONE, size: 0, color: "FFFFFF" };
const noBorders = { top: none, bottom: none, left: none, right: none, insideHorizontal: none, insideVertical: none };
const cellNoBorders = { top: none, bottom: none, left: none, right: none };

const t = (text, o = {}) => new TextRun({ text, font: SANS, size: 21, color: NAVY, ...o });
const p = (children, o = {}) => new Paragraph({ children: Array.isArray(children) ? children : [children], spacing: { after: 60, line: 276 }, ...o });

const section = (title) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: 210, after: 110 },
    border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: SAND, space: 4 } },
    children: [new TextRun({ text: title, font: SERIF, size: 28, color: NAVY })],
  });

// Title on the left, dates right-aligned on the same line.
const entry = (title, dates, o = {}) =>
  new Paragraph({
    keepNext: true,
    spacing: { before: o.before ?? 140, after: 20 },
    tabStops: [{ type: TabStopType.RIGHT, position: CW }],
    children: [
      new TextRun({ text: title, font: SERIF, size: 24, color: NAVY }),
      ...(o.badge ? [new TextRun({ text: "  " + o.badge, font: SANS, size: 16, bold: true, color: BRASS_D })] : []),
      new TextRun({ text: "\t" + dates, font: SANS, size: 19, color: MUTED }),
    ],
  });
const org = (text, extra) =>
  p([t(text, { color: BRASS_D, size: 20 }), ...(extra ? [t(" · " + extra, { color: MUTED, size: 20 })] : [])], { keepNext: true, spacing: { after: 60 } });
const bullet = (lead, rest) =>
  new Paragraph({
    numbering: { reference: "dots", level: 0 },
    spacing: { after: 30, line: 264 },
    children: lead ? [t(lead, { bold: true }), t(rest)] : [t(rest)],
  });
const tools = (list) => p(t(list.join("  ·  "), { size: 18, color: BRASS_D }), { spacing: { after: 64 } });

const link = (label, url) =>
  new ExternalHyperlink({ link: url, children: [t(label, { size: 18, color: NAVY })] });
const sep = () => t("  ·  ", { size: 18, color: BRASS });

function header({ photo, phone }) {
  const contacts = [
    t("Horsens, Denmark", { size: 18 }), sep(),
    link("tom.grzeskow@gmail.com", "mailto:tom.grzeskow@gmail.com"),
    ...(phone ? [sep(), t(phone, { size: 18 })] : []),
  ];
  const web = [
    link("tomasz-grzeskowiak.github.io", "https://tomasz-grzeskowiak.github.io/"), sep(),
    link("linkedin.com/in/tomasz-grzeskowiak", "https://www.linkedin.com/in/tomasz-grzeskowiak"), sep(),
    link("github.com/tomasz-grzeskowiak", "https://github.com/tomasz-grzeskowiak"),
  ];
  const left = [
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "Tomasz Grześkowiak", font: SERIF, size: 56, color: NAVY })] }),
    new Paragraph({ spacing: { after: 40 }, children: [new TextRun({ text: "Software Engineer, specialising in Machine Learning & AI Engineering", font: SERIF, italics: true, size: 22, color: BRASS })] }),
    p(t("BEng Software Engineering  ·  VIA University College", { size: 19, color: BRASS_D }), { spacing: { after: 140 } }),
    p(contacts, { spacing: { after: 30 } }),
    p(web, { spacing: { after: 0 } }),
  ];
  const photoW = 1500;
  const leftW = photo ? CW - photoW : CW;
  const row = [new TableCell({ width: { size: leftW, type: WidthType.DXA }, borders: cellNoBorders, verticalAlign: VerticalAlign.CENTER, children: left })];
  if (photo) {
    row.push(new TableCell({
      width: { size: photoW, type: WidthType.DXA }, borders: cellNoBorders, verticalAlign: VerticalAlign.CENTER,
      children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new ImageRun({ type: "jpg", data: fs.readFileSync(photo), transformation: { width: 100, height: 100 } })] })],
    }));
  }
  return [
    new Table({ width: { size: CW, type: WidthType.DXA }, columnWidths: photo ? [leftW, photoW] : [CW], borders: noBorders, rows: [new TableRow({ children: row })] }),
    new Paragraph({ spacing: { before: 120, after: 0 }, border: { bottom: { style: BorderStyle.SINGLE, size: 12, color: NAVY, space: 1 } }, children: [] }),
  ];
}

// Three figures in sand boxes (Atos).
function figures(items) {
  const w = Math.floor(CW / items.length);
  const widths = items.map((_, i) => (i === items.length - 1 ? CW - w * (items.length - 1) : w));
  const border = { style: BorderStyle.SINGLE, size: 24, color: "FFFFFF" };
  return new Table({
    width: { size: CW, type: WidthType.DXA }, columnWidths: widths, borders: noBorders,
    rows: [new TableRow({
      children: items.map(([n, label], i) => new TableCell({
        width: { size: widths[i], type: WidthType.DXA },
        shading: { type: ShadingType.CLEAR, color: "auto", fill: SAND_BG },
        borders: { top: border, bottom: border, left: border, right: border },
        margins: { top: 90, bottom: 90, left: 160, right: 120 },
        children: [
          new Paragraph({ spacing: { after: 0 }, children: [new TextRun({ text: n, font: SERIF, size: 30, color: NAVY })] }),
          new Paragraph({ spacing: { after: 0 }, children: [t(label, { size: 18, color: MUTED })] }),
        ],
      })),
    })],
  });
}

// Two-column label/value rows without borders (skills, education, languages).
function rows(items, labelW = 2000) {
  const valueW = CW - labelW;
  return new Table({
    width: { size: CW, type: WidthType.DXA }, columnWidths: [labelW, valueW], borders: noBorders,
    rows: items.map(([label, value, sub]) => new TableRow({
      children: [
        new TableCell({ width: { size: labelW, type: WidthType.DXA }, borders: cellNoBorders, margins: { top: 20, bottom: 20 }, children: [p(t(label, { size: 20, color: BRASS_D }), { spacing: { after: 0 } })] }),
        new TableCell({ width: { size: valueW, type: WidthType.DXA }, borders: cellNoBorders, margins: { top: 20, bottom: 20 }, children: [
          p(typeof value === "string" ? t(value) : value, { spacing: { after: 0 } }),
          ...(sub ? [p(t(sub, { size: 19, color: MUTED }), { spacing: { after: 0 } })] : []),
        ] }),
      ],
    })),
  });
}

const project = (name, meta, text, stack) => [
  entry(name, meta, { before: 100 }),
  p(t(text), { spacing: { after: 30, line: 264 } }),
  tools(stack),
];

const styles = { default: { document: { run: { font: SANS, size: 21, color: NAVY } } } };
const numbering = { config: [{ reference: "dots", levels: [{ level: 0, format: LevelFormat.BULLET, text: "–", alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 300, hanging: 220 } }, run: { color: BRASS } } }] }] };
const page = { size: { width: W, height: 16838 }, margin: { top: 900, bottom: 900, left: M, right: M } };

// ───────────── CV ─────────────
const cv = new Document({
  creator: "Tomasz Grześkowiak", title: "CV — Tomasz Grześkowiak", styles, numbering,
  sections: [{ properties: { page }, children: [
    ...header({ photo: path.join(__dirname, "photo.jpg"), phone: PHONE }),

    section("Profile"),
    p(t("Software engineer with three years of enterprise IT behind me as a SQL Server database administrator at Atos, now building data and automation solutions as a Digitalization Developer at Omterra (formerly Siemens Gamesa · Siemens Energy). I study Software Engineering at VIA University College, specialising in Machine Learning and AI Engineering, and build my own data projects on public energy data. Analytical and structured, used to 24/7 responsibility for production systems and to daily work with application owners, service managers and providers."), { spacing: { after: 40, line: 276 } }),

    section("Experience"),
    entry("Digitalization Developer", "2026 — now", { before: 60, badge: "NOW" }),
    org("Omterra (formerly Siemens Gamesa · Siemens Energy)", "Internship"),
    bullet("Self-service platform: ", "built onboarding and offboarding (granting, transferring and removing access). Primary developer in a two-person team."),
    bullet("Documentation: ", "guides for end users, administrators and developers; analysis of existing code."),
    bullet("Automation: ", "design guidelines and process automation, including automated technical documentation."),
    tools(["React", "TypeScript", "Power Platform", "Power Automate", "Dataverse", "MkDocs"]),

    entry("SQL Server Database Administrator", "2019 — 2022"),
    org("Atos Poland Global Services", "Full-time · also SQL Capacity Coordinator for the Achmea contract, 2020 — 2022"),
    figures([["~500", "SQL Server instances maintained"], ["12 TB+", "largest databases"], ["24/7", "on-call in a scheduled rotation"]]),
    p([], { spacing: { after: 40 } }),
    bullet("Administration ", "of SQL Server 2008 to 2019 and Azure: health checks of disks, files, jobs, users, configuration and security."),
    bullet("High availability: ", "stand-alone, clustered and Always On Availability Group environments."),
    bullet("Backup and recovery ", "with native SQL, Redgate, Commvault and DPM; disaster recovery plans and tests."),
    bullet("Migrations and lifecycle: ", "upgrades, decommissions and migrations from other database engines."),
    bullet("Performance: ", "instance tuning, troubleshooting, index design, performance reports and root cause analysis."),
    bullet("Business Intelligence: ", "SSIS deployments and error handling; SSRS reports and users."),
    bullet("Capacity and coordination: ", "capacity and user management, and coordinating changes across teams."),

    entry("Physiotherapist and Massage Therapist", "2016 — 2019"),
    org("MSWiA Hospital, Kinesis and Neuron centres, own practice", "Contract and self-employed, often several at once"),
    bullet("MSWiA Hospital, 2017 — 2019: ", "neurology and rehabilitation wards; physical therapy, exercise therapy one to one and in groups, massage, lymphatic drainage and hydrotherapy."),
    bullet("Neuron (2016 — 2017) and Kinesis (2018 — 2019) rehabilitation centres: ", "therapy and massage for people with neurological conditions, mainly after strokes and with cerebral palsy, children included."),
    bullet("Own practice, 2016 — 2019: ", "home visits with classic massage, lymphatic drainage and kinesio taping."),

    entry("Other work", "", { before: 160 }),
    rows([
      ["2023", "Pick Packer · REMA 1000, Horsens"],
      ["2015 — 2016", "Shop Assistant · Flying Tiger Copenhagen, Bydgoszcz"],
    ], 1700),

    section("Selected projects"),
    ...project("DK Offshore Watch", "Own project · 2026",
      "At what wave height do the crew boats of Danish offshore wind farms stay in port? A year of public ship positions (about 240 GB of AIS data) filtered with DuckDB and joined with wave data; the share of boats out halves at 1.46 m.",
      ["Python", "pandas", "DuckDB", "scikit-learn", "GitHub Actions"]),
    ...project("Danish Power Watch", "Own project · 2026",
      "When is Danish electricity cleanest and cheapest tomorrow? A CO₂ forecast retrained every evening on Energinet’s open data and published as a live dashboard.",
      ["Python", "pandas", "scikit-learn", "Jupyter", "GitHub Actions"]),
    ...project("Enterprise Self-Service Platform", "Internship",
      "Employees request access to business solutions themselves, and administrators run onboarding and offboarding from one place. A React and TypeScript code app on the Power Platform with Dataverse and automation flows.",
      ["React", "TypeScript", "Power Platform", "Dataverse"]),
    ...project("Plantify", "Study project · 2026",
      "Smart plant pot, web dashboard and machine-learning predictions for automated watering. My part: database design and the IoT layer (sensor payloads, MQTT, watering commands).",
      [".NET", "Arduino", "MQTT", "gRPC", "PostgreSQL", "ML"]),
    ...project("Machine Learning Notebooks", "Study · 2026",
      "Six notebooks from data preparation to evaluation: regression, tree models, logistic regression, SVM, a neural network for sentiment, and PCA with clustering.",
      ["Python", "scikit-learn", "pandas", "TensorFlow"]),

    section("Skills"),
    rows([
      ["Data", "SQL Server, Always On, SSIS / SSRS, Azure SQL, PostgreSQL, DuckDB, Power BI, data modelling"],
      ["AI & ML", "Python, pandas, scikit-learn, TensorFlow, forecasting"],
      ["Automation", "Power Platform, Power Automate, Dataverse, GitHub Actions"],
      ["Backend", ".NET, C#, Java, Spring Boot, gRPC, REST"],
      ["Frontend", "React, TypeScript, Blazor"],
      ["Tools", "Git, Docker, MkDocs, MQTT"],
      ["Ways of work", "Scrum (Scrum Master in three projects), incident and problem management"],
    ]),

    section("Education"),
    rows([
      ["2024 — 2028", "BEng Software Engineering", "VIA University College, Horsens · specialisation in Machine Learning and AI Engineering"],
      ["2015 — 2020", "BSc and MSc Physiotherapy", "Bydgoszcz College"],
      ["2011 — 2016", "BEng Biotechnology", "University of Technology and Life Sciences, Bydgoszcz"],
    ]),

    section("Languages, volunteering and interests"),
    rows([
      ["Languages", "English C1 (fluent)  ·  Polish (native)  ·  Danish A2 (learning)"],
      ["Volunteering", "Care and support assistant, 2013 — 2016", "Alzheimer’s Care Association and Multiple Sclerosis Association, Bydgoszcz"],
      ["Interests", "Botany and science, technology books, fantasy and science fiction, films and games"],
    ]),
  ] }],
});

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const file = path.join(OUT, NAME);
  fs.writeFileSync(file, await Packer.toBuffer(cv));
  console.log("Wrote " + file);
})();
