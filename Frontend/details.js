document.addEventListener("DOMContentLoaded", () => {
  loadStudents();
  loadEvents();
  loadRegistrations();
});

function showTab(tabName) {
  // Hide all tabs
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.style.display = 'none';
  });
  
  // Remove active class from all tabs
  document.querySelectorAll('.tab').forEach(tab => {
    tab.classList.remove('active');
  });
  
  // Show selected tab
  document.getElementById(tabName + 'Tab').style.display = 'block';
  
  // Add active class to clicked tab
  event.target.classList.add('active');
}

async function loadStudents() {
  try {
    const response = await fetch("http://localhost:3000/api/students");
    const data = await response.json();
    
    const tbody = document.getElementById("studentsBody");
    tbody.innerHTML = "";
    
    data.data.forEach(student => {
      tbody.innerHTML += `
        <tr>
          <td>${student.student_id}</td>
          <td>${student.first_name}</td>
          <td>${student.last_name}</td>
          <td>${student.department}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Error:", err);
  }
}

async function loadEvents() {
  try {
    const response = await fetch("http://localhost:3000/api/events");
    const data = await response.json();
    
    const tbody = document.getElementById("eventsBody");
    tbody.innerHTML = "";
    
    data.data.forEach(event => {
      const spotsLeft = event.max_participants - event.current_participants;
      const spotColor = spotsLeft > 0 ? 'green' : 'red';
      tbody.innerHTML += `
        <tr>
          <td>${event.event_id}</td>
          <td>${event.event_name}</td>
          <td>${event.event_date}</td>
          <td>${event.max_participants}</td>
          <td>${event.current_participants}</td>
          <td style="color: ${spotColor}; font-weight: bold;">${spotsLeft}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Error:", err);
  }
}

async function loadRegistrations() {
  try {
    const response = await fetch("http://localhost:3000/api/registrations");
    const data = await response.json();
    
    const tbody = document.getElementById("registrationsBody");
    tbody.innerHTML = "";
    
    data.data.forEach(reg => {
      tbody.innerHTML += `
        <tr>
          <td>${reg.registration_id}</td>
          <td>${reg.first_name} ${reg.last_name} (${reg.student_id})</td>
          <td>${reg.event_name} (${reg.event_id})</td>
          <td>${reg.registration_date}</td>
        </tr>
      `;
    });
  } catch (err) {
    console.error("Error:", err);
  }
}