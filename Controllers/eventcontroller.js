const pool = require("../db/dbconnection.js");

const addEvent = async (req, res) => {
  try {
    console.log("📥 Received request body:", req.body); // ADD THIS
    
    const { event_name, event_date, max_participants } = req.body;
    
    // Validate input
    if (!event_name || !event_date || !max_participants) {
      console.log("❌ Missing fields:", { event_name, event_date, max_participants }); // ADD THIS
      return res.status(400).json({ 
        success: false, 
        message: "Please provide event_name, event_date, and max_participants" 
      });
    }
    
    console.log("✅ Inserting into DB:", { event_name, event_date, max_participants }); // ADD THIS
    
    // Insert into database
    const result = await pool.query(
      'INSERT INTO events (event_name, event_date, max_participants, current_participants) VALUES ($1, $2, $3, 0) RETURNING event_id',
      [event_name, event_date, max_participants]
    );
    
    console.log("✅ DB Result:", result.rows[0]); // ADD THIS
    
    res.status(201).json({
      success: true,
      eventid: result.rows[0].event_id,
      message: "Event added successfully"
    });
    
  } catch (error) {
    console.error("❌ Error adding event:", error); // ADD THIS
    res.status(500).json({ 
      success: false, 
      message: "Error adding event" 
    });
  }
};

const getAllEvents = async (req, res) => {
  try {
    const result = await pool.query('SELECT * FROM events ORDER BY event_date');
    res.json({
      success: true,
      count: result.rows.length,
      data: result.rows
    });
  } catch (error) {
    console.error("Error getting events:", error);
    res.status(500).json({ 
      success: false, 
      message: "Error retrieving events" 
    });
  }
};

module.exports = {
  addEvent,
  getAllEvents
};