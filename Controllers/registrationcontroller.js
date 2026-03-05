const pool = require("../db/dbconnection.js"); // This gets the pool directly

const registerStudent = async (req, res) => {
  try {
    const { student_id, event_id } = req.body;
    
    console.log("📥 Registration request:", { student_id, event_id });
    
    // Validate input
    if (!student_id || !event_id) {
      return res.status(400).json({ 
        success: false, 
        message: "Please provide student_id and event_id" 
      });
    }
    
    // Check if student exists
    const studentCheck = await pool.query(
      'SELECT * FROM students WHERE student_id = $1',
      [student_id]
    );
    
    if (studentCheck.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Student not found" 
      });
    }
    
    // Check if event exists and has spots
    const eventCheck = await pool.query(
      'SELECT * FROM events WHERE event_id = $1',
      [event_id]
    );
    
    if (eventCheck.rows.length === 0) {
      return res.status(404).json({ 
        success: false, 
        message: "Event not found" 
      });
    }
    
    const event = eventCheck.rows[0];
    if (event.current_participants >= event.max_participants) {
      return res.status(400).json({ 
        success: false, 
        message: "Event is full. No available spots." 
      });
    }
    
    // Check if student is already registered for this event
    const registrationCheck = await pool.query(
      'SELECT * FROM registrations WHERE student_id = $1 AND event_id = $2',
      [student_id, event_id]
    );
    
    if (registrationCheck.rows.length > 0) {
      return res.status(400).json({ 
        success: false, 
        message: "Student is already registered for this event" 
      });
    }
    
    // Start transaction
    const client = await pool.connect();
    
    try {
      await client.query('BEGIN');
      
      // Insert registration
      const registrationResult = await client.query(
        'INSERT INTO registrations (student_id, event_id, registration_date) VALUES ($1, $2, CURRENT_DATE) RETURNING registration_id',
        [student_id, event_id]
      );
      
      // Update event participants count
      await client.query(
        'UPDATE events SET current_participants = current_participants + 1 WHERE event_id = $1',
        [event_id]
      );
      
      await client.query('COMMIT');
      
      console.log("✅ Registration successful:", registrationResult.rows[0]);
      
      res.status(201).json({
        success: true,
        registration_id: registrationResult.rows[0].registration_id,
        message: "Student registered successfully"
      });
      
    } catch (error) {
      await client.query('ROLLBACK');
      throw error;
    } finally {
      client.release();
    }
    
  } catch (error) {
    console.error("❌ Error registering student:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error registering student" 
    });
  }
};

const getAllRegistrations = async (req, res) => {
  try {
    const result = await pool.query(
      `SELECT 
        r.registration_id, 
        r.registration_date,
        s.student_id, 
        s.first_name, 
        s.last_name, 
        s.department,
        e.event_id, 
        e.event_name, 
        e.event_date
       FROM registrations r
       JOIN students s ON r.student_id = s.student_id
       JOIN events e ON r.event_id = e.event_id
       ORDER BY r.registration_date DESC`
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
    
  } catch (error) {
    console.error("Error getting registrations:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error retrieving registrations" 
    });
  }
};

const getRegistrationsByStudent = async (req, res) => {
  try {
    const { studentId } = req.params;
    
    const result = await pool.query(
      `SELECT 
        r.registration_id, 
        r.registration_date,
        e.event_id, 
        e.event_name, 
        e.event_date
       FROM registrations r
       JOIN events e ON r.event_id = e.event_id
       WHERE r.student_id = $1
       ORDER BY r.registration_date DESC`,
      [studentId]
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
    
  } catch (error) {
    console.error("Error getting student registrations:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error retrieving student registrations" 
    });
  }
};

const getRegistrationsByEvent = async (req, res) => {
  try {
    const { eventId } = req.params;
    
    const result = await pool.query(
      `SELECT 
        r.registration_id, 
        r.registration_date,
        s.student_id, 
        s.first_name, 
        s.last_name, 
        s.department
       FROM registrations r
       JOIN students s ON r.student_id = s.student_id
       WHERE r.event_id = $1
       ORDER BY r.registration_date DESC`,
      [eventId]
    );
    
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
    
  } catch (error) {
    console.error("Error getting event registrations:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error retrieving event registrations" 
    });
  }
};

module.exports = {
  registerStudent,
  getAllRegistrations,
  getRegistrationsByStudent,
  getRegistrationsByEvent
};