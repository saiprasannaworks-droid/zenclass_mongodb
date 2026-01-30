// === Topics taught in October ===
print("=== Topics taught in October ===");
db.topics.find(
  { date: { $gte: ISODate("2020-10-01"), $lte: ISODate("2020-10-31") } }
).forEach(doc => printjson(doc));

// === Tasks given in October ===
print("=== Tasks given in October ===");
db.tasks.find(
  { date: { $gte: ISODate("2020-10-01"), $lte: ISODate("2020-10-31") } }
).forEach(doc => printjson(doc));

// === Company drives between 15-Oct and 31-Oct ===
print("=== Company drives between 15-Oct and 31-Oct ===");
db.company_drives.find(
  { date: { $gte: ISODate("2020-10-15"), $lte: ISODate("2020-10-31") } }
).forEach(doc => printjson(doc));

// === Company drives with appeared students (full student info) ===
print("=== Company drives with appeared students ===");
db.company_drives.aggregate([
  {
    $lookup: {
      from: "users",
      localField: "students_appeared",
      foreignField: "_id",
      as: "appeared_students"
    }
  },
  { $sort: { date: 1 } }
]).forEach(doc => printjson(doc));

// === Number of problems solved per user in CodeKata ===
print("=== Number of problems solved per user in CodeKata ===");
db.codekata.find({}, { _id: 1, problems_solved: 1 }).sort({ problems_solved: -1 })
  .forEach(doc => printjson(doc));

// === Mentors with more than 15 mentees ===
print("=== Mentors with more than 15 mentees ===");
db.mentors.find({ mentee_count: { $gt: 15 } })
  .forEach(doc => printjson(doc));

// === Number of users absent and tasks not submitted ===
print("=== Number of users absent and tasks not submitted ===");
const absentAndNotSubmitted = db.attendance.aggregate([
  { $match: { present: false } },
  {
    $lookup: {
      from: "tasks",
      localField: "user_id",
      foreignField: "user_id",
      as: "user_tasks"
    }
  },
  { $match: { "user_tasks.submitted": false } },
  { $count: "absent_and_not_submitted" }
]).toArray();

printjson(absentAndNotSubmitted[0] || { absent_and_not_submitted: 0 });
