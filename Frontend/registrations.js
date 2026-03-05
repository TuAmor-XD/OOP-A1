document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const submitBtn = document.getElementById("registerBtn");
  const messageDiv = document.getElementById("message");
  let isSubmitting = false;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    const studentId = document.getElementById("student_id").value.trim();
    const eventId = document.getElementById("event_id").value.trim();

    // Clear previous message
    if (messageDiv) messageDiv.innerHTML = "";

    if (!studentId || !eventId) {
      alert("Please fill in both Student ID and Event ID!");
      return;
    }

    if (parseInt(studentId) <= 0 || parseInt(eventId) <= 0) {
      alert("Please enter valid positive numbers for IDs");
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Registering...";

    try {
      const response = await fetch("http://localhost:3000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          student_id: parseInt(studentId),
          event_id: parseInt(eventId)
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        // Success
        alert(`✅ Student registered successfully! Registration ID: ${data.registration_id}`);
        if (messageDiv) {
          messageDiv.innerHTML = `<div class="success-message">✅ Registered! ID: ${data.registration_id}</div>`;
        }
        form.reset(); // Clear the form
      } else {
        // Error from server
        alert(`❌ ${data.message || "Error registering student"}`);
        if (messageDiv) {
          messageDiv.innerHTML = `<div class="error-message">❌ ${data.message}</div>`;
        }
      }
      
    } catch (err) {
      console.error("Error:", err);
      alert("❌ Error connecting to server. Make sure the server is running.");
      if (messageDiv) {
        messageDiv.innerHTML = `<div class="error-message">❌ Connection error</div>`;
      }
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Register Student";
    }
  });
});