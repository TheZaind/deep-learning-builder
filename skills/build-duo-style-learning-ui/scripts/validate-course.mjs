import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";

const courseDir = path.resolve(process.argv[2] || "");
const required = ["index.html", "styles.css", "app.js", "course-data.js", "SOURCE_COVERAGE.md", "GUIDE.md"];
const errors = [];
if (!process.argv[2] || !fs.existsSync(courseDir)) errors.push("course folder does not exist");
else {
  for (const file of required) if (!fs.existsSync(path.join(courseDir, file))) errors.push(`missing ${file}`);
  if (!fs.existsSync(path.join(courseDir, "assets"))) errors.push("missing assets folder");
}
const read = (file) => fs.existsSync(path.join(courseDir, file)) ? fs.readFileSync(path.join(courseDir, file), "utf8") : "";
let data = {};
try {
  const context = { window: {} };
  vm.runInNewContext(read("course-data.js"), context, { filename: "course-data.js" });
  data = context.window.COURSE_DATA || {};
} catch (error) {
  errors.push(`course-data.js cannot execute: ${error.message}`);
}
for (const key of ["sourceCoverage", "sourcePolicy", "mascotName", "learningScience", "glossary", "competencies", "activities", "chapters", "sound"]) {
  if (!(key in data)) errors.push(`course-data.js missing ${key}`);
}
if (!Array.isArray(data.chapters) || data.chapters.length === 0) errors.push("course needs chapters");
for (const chapter of data.chapters || []) {
  if (!Array.isArray(chapter.pages) || chapter.pages.length < 2) errors.push(`${chapter.id || "chapter"} needs at least 2 pages`);
}
if (data.mascotName !== "Mika") errors.push('mascotName must be "Mika"');
if (!Array.isArray(data.activities) || data.activities.length < 6) errors.push("course needs at least 6 activities");
const types = new Set((data.activities || []).map((activity) => activity.type));
for (const type of ["yes-no", "true-false", "multiple-choice", "matching", "ordering", "self-explanation", "transfer", "simulation"]) {
  if (!types.has(type)) errors.push(`missing ${type} activity`);
}
const activityIds = new Set((data.activities || []).map((activity) => activity.id));
for (const activity of data.activities || []) {
  for (const key of ["sourceRefs", "bloomLevel", "priorKnowledge", "transferPrompt"]) if (!(key in activity)) errors.push(`${activity.id || "activity"} missing ${key}`);
}
for (const item of data.sourceCoverage || []) {
  if (!item.id) errors.push("sourceCoverage item missing id");
  if (!Array.isArray(item.coveredBy) || item.coveredBy.length === 0) errors.push(`${item.id} has no coveredBy references`);
  for (const ref of item.coveredBy || []) if (!activityIds.has(ref)) errors.push(`${item.id} references missing activity ${ref}`);
}
const allSourceRefs = new Set((data.activities || []).flatMap((activity) => activity.sourceRefs || []));
for (const item of data.sourceCoverage || []) if (!allSourceRefs.has(item.id)) errors.push(`${item.id} is not referenced by any activity sourceRefs`);
for (const item of data.sourceCoverage || []) if (!read("SOURCE_COVERAGE.md").includes(item.id)) errors.push(`SOURCE_COVERAGE.md missing ${item.id}`);
for (const id of ["path", "activity", "lesson-dialog", "close-lesson", "glossary-dialog", "reset", "export"]) if (!read("index.html").includes(`id="${id}"`)) errors.push(`index.html missing #${id}`);
if (!/prefers-reduced-motion/.test(read("styles.css"))) errors.push("missing reduced motion CSS");
if (!/@media\s*\(max-width:\s*\d+px\)/.test(read("styles.css"))) errors.push("missing mobile media query");
for (const token of ["localStorage", "showModal", "lesson-dialog", "close-lesson", "renderSimulation", "reset", "export", "AudioContext", "sound-toggle"]) if (!read("app.js").includes(token)) errors.push(`app.js missing ${token}`);
if (errors.length) {
  console.error("Course validation failed:");
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}
console.log(`Course validation passed: ${courseDir}`);
