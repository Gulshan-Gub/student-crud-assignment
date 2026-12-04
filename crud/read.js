// crud/read.js -- READ operations (the "R" in CRUD)
const Student = require("../models/Student");

// Find ALL documents in the collection
async function readAll() {
    const allStudents = await Student.find();
    return allStudents;
}

// Find with a filter: only students with marks >= 50
async function readPassed() {
    const passed = await Student.find({ marks: { $gte: 50 } });
    return passed;
}
// Find students who failed (marks < 50)
async function readFailed() {
    const failed = await Student.find({ marks: { $lt: 50 } });
    return failed;
}
// Find students enrolled in a specific course
async function readByCourse(course) {
    const students = await Student.find({ enrolledCourses: course });
    return students;
}
// Find ONE document by its MongoDB _id
async function readById(id) {
    const one = await Student.findById(id);
    return one;
}

// Find ONE document that matches a condition
async function readByEmail(email) {
    const byEmail = await Student.findOne({ email: email });
    return byEmail;
}

// Sort, limit, and pick only some fields
async function readTopStudents() {
    const topFive = await Student
        .find()
        .sort({ marks: -1 })
        .limit(5)
        .select("name marks");
    return topFive;
}

module.exports = {
    readAll,
    readPassed,
    readFailed,
    readByCourse,
    readById,
    readByEmail,
    readTopStudents
};