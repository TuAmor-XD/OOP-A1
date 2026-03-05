document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("studentform");
  const submitBtn = document.getElementById("submitbtn");
  const messageDiv = document.getElementById("message");
  const studentsList = document.getElementById("studentsList");
  let isSubmitting = false;

  // Load and display all students when page loads
  loadAllStudents();

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    
    if (isSubmitting) return;
    
    const firstName = document.getElementById("fname").value.trim();
    const lastName = document.getElementById("lname").value.trim();
    const department = document.getElementById("department").value.trim();

    if (!firstName || !lastName || !department) {
      alert("Please fill all fields!");
      return;
    }

    isSubmitting = true;
    submitBtn.disabled = true;
    submitBtn.textContent = "Adding...";

    try {
      const response = await fetch("http://localhost:3000/api/student", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          first_name: firstName,
          last_name: lastName,
          department: department
        })
      });

      const data = await response.json();
      
      if (response.ok) {
        // Show success message with ID
        messageDiv.innerHTML = `<div class="success-message">✅ Student added successfully! ID: ${data.studentid}</div>`;
        
        // Auto-fill the student ID field
        document.getElementById("studentId").value = data.studentid;
        
        // Clear input fields but keep the ID visible
        document.getElementById("fname").value = "";
        document.getElementById("lname").value = "";
        document.getElementById("department").value = "";
        
        // Reload the students list
        loadAllStudents();
      } else {
        messageDiv.innerHTML = `<div class="error-message">❌ ${data.message || "Error adding student"}</div>`;
      }
      
    } catch (err) {
      console.error("Error:", err);
      messageDiv.innerHTML = `<div class="error-message">❌ Error connecting to server</div>`;
    } finally {
      isSubmitting = false;
      submitBtn.disabled = false;
      submitBtn.textContent = "Submit";
    }
  });

  // Function to load and display all students
  async function loadAllStudents() {
    try {
      const response = await fetch("http://localhost:3000/api/students");
      const data = await response.json();
      
      if (data.success && data.data.length > 0) {
        let html = '<table class="student-table">';
        html += `
          <thead>
            <tr>
              <th>ID</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Department</th>
            </tr>
          </thead>
          <tbody>
        `;
        
        data.data.forEach(student => {
          html += `
            <tr>
              <td><strong>${student.student_id}</strong></td>
              <td>${student.first_name}</td>
              <td>${student.last_name}</td>
              <td>${student.department}</td>
            </tr>
          `;
        });
        
        html += '</tbody></table>';
        studentsList.innerHTML = html;
      } else {
        studentsList.innerHTML = '<p>No students found.</p>';
      }
    } catch (err) {
      console.error("Error loading students:", err);
      studentsList.innerHTML = '<p class="error-message">Error loading students</p>';
    }
  }
});