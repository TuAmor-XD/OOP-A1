const pool = require("../db/dbconnection.js"); 

const addStudent = async (req, res) => {
  try {
    const { first_name, last_name, department } = req.body;
    
    console.log("Adding student:", { first_name, last_name, department }); // Debug log
    
    const result = await pool.query(
      'INSERT INTO students (first_name, last_name, department) VALUES ($1, $2, $3) RETURNING student_id',
      [first_name, last_name, department]
    );
    
    console.log("Student added with ID:", result.rows[0].student_id); // Debug log
    
    res.json({ 
      message: "Student added",
      studentid: result.rows[0].student_id 
    });
  } catch (error) {
    console.error("Error adding student:", error);
    res.status(500).json({ message: "Error adding student" });
  }
};

const getAllStudents = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM students ORDER BY student_id');
    res.json({ 
      message: "Students retrieved",
      data: result.rows 
    });
  } catch (error) {
    console.error("Error getting students:", error);
    res.status(500).json({ message: "Error retrieving students" });
  }
};

const getStudentById = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('SELECT * FROM students WHERE student_id = $1', [id]);
    
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Student not found" });
    }
    
    res.json({ 
      message: "Student retrieved",
      data: result.rows[0] 
    });
  } catch (error) {
    console.error("Error getting student:", error);
    res.status(500).json({ message: "Error retrieving student" });
  }
};

module.exports = {
  addStudent,
  getAllStudents,
  getStudentById
};