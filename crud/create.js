// crud/create.js -- CREATE operations (the "C" in CRUD)
const Student = require("../models/Student");

async function createWithSave() {
    const newStudent = new Student({
        name: "Alice Rahman",
        email: "alice@example.com",
        marks: 85,
        enrolledCourses: ["SWE301", "SWE302"]
    });
    const saved = await newStudent.save();
    return saved;
}

async function createWithCreate() {
    const student = await Student.create({
        name: "Rahim Uddin",
        email: "rahim@example.com",
        marks: 72
    });
    return student;
}

async function createMany() {
    const students = await Student.insertMany([
        { name: "Karim Hasan", email: "karim@example.com", marks: 91 },
        { name: "Tania Akter", email: "tania@example.com", marks: 45 }
    ]);
    return students;
}

async function createInvalid() {
    try {
        await Student.create({ name: "No Marks", email: "x@example.com" });
        return { failed: false };
    } catch (err) {
        return { failed: true, message: err.message };
    }
}
// Try to create a student with an existing email
async function createDuplicateEmail() {
    try {
        await Student.create({
            name: "Duplicate Alice",
            email: "alice@example.com",
            marks: 80
        });
        return { failed: false };
    } catch (err) {
        return { failed: true, message: err.message };
    }
}

// Try to create a student with invalid marks
async function createInvalidMarks() {
    try {
        await Student.create({
            name: "Invalid Marks",
            email: "invalidmarks@example.com",
            marks: -5
        });
        return { failed: false };
    } catch (err) {
        return { failed: true, message: err.message };
    }
}
module.exports = {
    createWithSave,
    createWithCreate,
    createMany,
    createInvalid,
    createDuplicateEmail,
    createInvalidMarks
};