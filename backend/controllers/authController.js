const Student = require("../models/student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER STUDENT
const register = async (req, res) => {
  try {
    const {
      fullName,
      username,
      email,
      password,
      studentClass,
      department,
      school,
    } = req.body;

    // Check required fields
    if (
      !fullName ||
      !username ||
      !email ||
      !password ||
      !studentClass ||
      !department ||
      !school
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields",
      });
    }

    // Check if student already exists
    const existingStudent = await Student.findOne({
      $or: [
        { email: email.toLowerCase() },
        { username: username },
      ],
    });

    if (existingStudent) {
      return res.status(400).json({
        message: "Email or username already exists",
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create student
    const student = await Student.create({
      fullName,
      username,
      email: email.toLowerCase(),
      password: hashedPassword,
      studentClass,
      department,
      school,
    });

    // Create JWT token
    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(201).json({
      message: "Registration successful!",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        username: student.username,
        email: student.email,
        studentClass: student.studentClass,
        department: student.department,
        school: student.school,
        points: student.points,
        level: student.level,
      },
    });
  } catch (error) {
    console.error("REGISTER ERROR:", error);

    return res.status(500).json({
      message: "Registration failed",
      error: error.message,
    });
  }
};

// LOGIN STUDENT
const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Please enter your email and password",
      });
    }

    // Find student
    const student = await Student.findOne({
      email: email.toLowerCase(),
    });

    if (!student) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Compare passwords
    const passwordMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    // Create JWT token
    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    return res.status(200).json({
      message: "Login successful!",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        username: student.username,
        email: student.email,
        studentClass: student.studentClass,
        department: student.department,
        school: student.school,
        points: student.points,
        level: student.level,
      },
    });
  } catch (error) {
    console.error("LOGIN ERROR:", error);

    return res.status(500).json({
      message: "Login failed",
      error: error.message,
    });
  }
};

module.exports = {
  register,
  login,
};