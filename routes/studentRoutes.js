const express = require("express");
const router = express.Router();
const db = require("../config/db");

const isValidId = (id) => /^\d+$/.test(id);

// task1 route for create a new student
router.post("/", async (req, res) => {
  try {
    const { name, email, phone, course, age } = req.body;

    if (!name || !email || !phone || !course || !age) {
      return res.status(400).json({
        success: false,
        message: "Required student information is missing",
      });
    }

    const [result] = await db.query(
      "INSERT INTO students (name, email, phone, course, age) VALUES (?, ?, ?, ?, ?)",
      [name, email, phone, course, age]
    );

    const [newStudent] = await db.query(
      "SELECT * FROM students WHERE id = ?",
      [result.insertId]
    );

    res.status(201).json({
      success: true,
      message: "Student created successfully",
      data: newStudent[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});



// task 2 getting all students data from database

router.get("/", async (req, res) => {
  try {
    const [students] = await db.query("SELECT * FROM students");

    res.status(200).json({
      success: true,
      message: "Students fetched successfully",
      data: students,
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});




// task 3 geetting specific student using id 
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const [student] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    if (student.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "Student fetched successfully",
      data: student[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


// task 4 updating student data using idd
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { name, email, phone, course, age } = req.body;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    if (!name || !email || !phone || !course || !age) {
      return res.status(400).json({
        success: false,
        message: "Required student information is missing",
      });
    }

    const [existing] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await db.query(
      "UPDATE students SET name = ?, email = ?, phone = ?, course = ?, age = ? WHERE id = ?",
      [name, email, phone, course, age, id]
    );

    const [updatedStudent] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Student updated successfully",
      data: updatedStudent[0],
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});


// task 5 deleteing student using iid
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    if (!isValidId(id)) {
      return res.status(400).json({
        success: false,
        message: "Invalid student ID",
      });
    }

    const [existing] = await db.query("SELECT * FROM students WHERE id = ?", [id]);

    if (existing.length === 0) {
      return res.status(404).json({
        success: false,
        message: "Student not found",
      });
    }

    await db.query("DELETE FROM students WHERE id = ?", [id]);

    res.status(200).json({
      success: true,
      message: "Student deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

module.exports = router;