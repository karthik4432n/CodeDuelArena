const Problem = require("../models/Problem");
const defaultProblems = require("../data/problemsSeed");

exports.getProblems = async (req, res) => {
  try {
    const problems = await Problem.find().select("title difficulty constraints category examples");
    res.json(problems);
  } catch (error) {
    console.error("Get Problems Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching problems." });
  }
};

exports.getProblemById = async (req, res) => {
  try {
    const problem = await Problem.findById(req.params.id);
    if (!problem) {
      return res.status(404).json({ message: "Problem not found." });
    }
    const problemObj = typeof problem.toObject === "function" ? problem.toObject() : { ...problem };
    problemObj.testCases = (problemObj.testCases || []).filter((tc) => tc.isPublic);
    res.json(problemObj);
  } catch (error) {
    console.error("Get Problem ID Error:", error);
    res.status(500).json({ message: "Server error occurred while fetching problem." });
  }
};

// Seed utility logic: inserts only problems whose title does not already exist
// and backfills missing codeTemplates.c on existing problems
exports.seedProblems = async () => {
  try {
    const existing = await Problem.find();
    const existingByTitle = new Map(existing.map((p) => [p.title, p]));
    const missingProblems = defaultProblems.filter((p) => !existingByTitle.has(p.title));

    for (const seed of defaultProblems) {
      const doc = existingByTitle.get(seed.title);
      if (doc && (!doc.codeTemplates || !doc.codeTemplates.c)) {
        doc.codeTemplates = { ...(doc.codeTemplates || {}), c: seed.codeTemplates.c };
        await doc.save();
      }
    }

    if (missingProblems.length === 0) {
      console.log("Problems already seeded, skipping...");
      return;
    }

    await Problem.insertMany(missingProblems);
    console.log(`Seeded ${missingProblems.length} new problem(s) successfully!`);
  } catch (error) {
    console.error("Error seeding problems:", error);
  }
};
