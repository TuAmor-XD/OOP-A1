const express = require("express");
const router = express.Router()

const studentController = require("../Controllers/studentcontroller");
const eventController = require("../Controllers/eventcontroller");
const registrationController = require("../Controllers/registrationcontroller");

// Student routes
router.post("/student", studentController.addStudent);
router.get("/students", studentController.getAllStudents);

// Event routes
router.post("/event", eventController.addEvent);
router.get("/events", eventController.getAllEvents);

// Registration routes (only what we need)
router.post("/register", registrationController.registerStudent);
router.get("/registrations", registrationController.getAllRegistrations);

module.exports = router;