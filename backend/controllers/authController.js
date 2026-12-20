const Student = require("../models/student");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

// REGISTER STUDENT
const registerStudent = async (req, res) => {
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

    if (
      !fullName ||
      !username ||
      !email ||
      !password ||
      !studentClass ||
      !department
    ) {
      return res.status(400).json({
        message: "Please fill in all required fields",
      });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const normalizedUsername = username.toLowerCase().trim();

    const existingStudent = await Student.findOne({
      $or: [
        { email: normalizedEmail },
        { username: normalizedUsername },
      ],
    });

    if (existingStudent) {
      return res.status(409).json({
        message: "Email or username already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 12);

    const student = await Student.create({
      fullName,
      username: normalizedUsername,
      email: normalizedEmail,
      password: hashedPassword,
      studentClass,
      department,
      school,
    });

    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(201).json({
      message: "Account created successfully!",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        username: student.username,
        email: student.email,
        studentClass: student.studentClass,
        department: student.department,
        points: student.points,
        xp: student.xp,
        level: student.level,
      },
    });
  } catch (error) {
    console.error("Registration error:", error.message);

    res.status(500).json({
      message: "Registration failed",
    });
  }
};

// LOGIN STUDENT
const loginStudent = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Enter your email and password",
      });
    }

    const student = await Student.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!student) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const passwordMatch = await bcrypt.compare(
      password,
      student.password
    );

    if (!passwordMatch) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const token = jwt.sign(
      { id: student._id },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful!",
      token,
      student: {
        id: student._id,
        fullName: student.fullName,
        username: student.username,
        email: student.email,
        studentClass: student.studentClass,
        department: student.department,
        points: student.points,
        xp: student.xp,
        level: student.level,
      },
    });
  } catch (error) {
    console.error("Login error:", error.message);

    res.status(500).json({
      message: "Login failed",
    });
  }
};

module.exports = {
  registerStudent,
  loginStudent,
};