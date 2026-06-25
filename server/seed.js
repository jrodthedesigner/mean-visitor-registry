const Visitor = require('./models/Visitor');

/**
 * Default demo content. The public demo re-seeds to this so that visitor edits
 * — including anything inappropriate — never persist for long. Used on startup
 * and on a timer (see app.js), gated by the DEMO_RESET env var.
 */
const defaultVisitors = [
  { name: 'Maria González', feedback: 'Clean, simple registry — signing in took seconds.' },
  { name: 'James Carter', feedback: 'Nice MEAN demo. The Angular form is snappy and clear.' },
  { name: 'Priya Patel', feedback: 'Adding, editing, and deleting all worked perfectly.' },
  { name: "Liam O'Brien", feedback: 'Solid full-stack example — Angular + Express + MongoDB.' },
  { name: 'Sofia Rossi', feedback: 'Easy to use. Would love a search feature next!' },
];

/** Wipe the visitors collection and re-insert the default demo data. */
async function seedDatabase() {
  await Visitor.deleteMany({});
  await Visitor.insertMany(defaultVisitors);
  console.log(`Demo reset: seeded ${defaultVisitors.length} default visitors`);
}

module.exports = { seedDatabase, defaultVisitors };
