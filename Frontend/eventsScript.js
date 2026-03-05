document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("eventform");
  const submitBtn = document.getElementById("submitbtn");
  let isSubmitting = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    const eventName = document.getElementById("eventname").value.trim();
    const eventDate = document.getElementById("eventdate").value; 
    const maxParticipants = document.getElementById("maxparticipants").value.trim();

    if (!eventName || !eventDate || !maxParticipants) {
      alert("Please fill all fields!");
      return;
    }

    // Validate date format (should be YYYY-MM-DD from date input)
    const dateRegex = /^\d{4}-\d{2}-\d{2}$/;
    if (!dateRegex.test(eventDate)) {
      alert("Please use the date picker or enter date as YYYY-MM-DD");
      return;
    }

    if (parseInt(maxParticipants) <= 0) {
      alert("Max participants must be a positive number");
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Adding...";

    try {
      const response = await fetch("http://localhost:3000/api/event", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          event_name: eventName,
          event_date: eventDate, // Now in correct YYYY-MM-DD format
          max_participants: parseInt(maxParticipants)
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        alert(`Event added successfully! Event ID: ${data.eventid}`);
        form.reset();
      } else {
        alert(data.message || "Error adding event");
      }
      
    } catch (err) {
      console.error("Error:", err);
      alert("Error adding event. Check console for details.");
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit";
    }
  });
});