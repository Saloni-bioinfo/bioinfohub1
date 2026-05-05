// ---------- ACTIVE NAVBAR HIGHLIGHT ----------
function setActivePage() {
  let links = document.querySelectorAll("nav a");
  let currentPage = window.location.pathname.split("/").pop();

  links.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}
setActivePage();

// ---------- DARK MODE ----------
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
}

// Load saved theme
window.onload = function () {
  if (localStorage.getItem("theme") === "dark") {
    document.body.classList.add("dark");
  }
};

// ---------- SCROLL TO TOP ----------
let topBtn = document.getElementById("topBtn");

window.onscroll = function () {
  if (document.documentElement.scrollTop > 200) {
    topBtn.style.display = "block";
  } else {
    topBtn.style.display = "none";
  }
};

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ---------- NOTES ----------
let notesData = [];

function loadNotes() {
  document.getElementById("notes").innerHTML = "<p class='loading'>Loading Notes...</p>";

  fetch("http://localhost:5000/notes")
    .then(res => res.json())
    .then(data => {
      notesData = data;
      displayNotes(notesData);
    });
}

function displayNotes(data) {
  let output = "";
  data.forEach(note => {
    output += `
      <div class="card">
        <h3>${note.title}</h3>
        <p><b>Subject:</b> ${note.subject}</p>
        <p><b>Description:</b> ${note.description}</p>
        <p><b>Date:</b> ${new Date(note.upload_date).toDateString()}</p>
        <a href="${note.file_link}" target="_blank">
          <button>Download</button>
        </a>
      </div>
    `;
  });
  document.getElementById("notes").innerHTML = output;
}

function searchNotes() {
  let value = document.getElementById("searchNote").value.toLowerCase();

  let filtered = notesData.filter(n =>
    n.title.toLowerCase().includes(value) ||
    n.subject.toLowerCase().includes(value)
  );

  displayNotes(filtered);
}

// ---------- TOOLS ----------
let toolsData = [];

function loadTools() {
  document.getElementById("tools").innerHTML = "<p class='loading'>Loading Tools...</p>";

  fetch("http://localhost:5000/tools")
    .then(res => res.json())
    .then(data => {
      toolsData = data;
      displayTools(toolsData);
    });
}

function displayTools(data) {
  let output = "";
  data.forEach(tool => {
    output += `
      <div class="card">
        <h3>${tool.tool_name}</h3>
        <p><b>Category:</b> ${tool.category}</p>
        <p><b>Description:</b> ${tool.description}</p>
        <a href="${tool.tool_link}" target="_blank">
          <button>Open Tool</button>
        </a>
      </div>
    `;
  });
  document.getElementById("tools").innerHTML = output;
}

function searchTools() {
  let value = document.getElementById("searchTool").value.toLowerCase();

  let filtered = toolsData.filter(t =>
    t.tool_name.toLowerCase().includes(value) ||
    t.category.toLowerCase().includes(value)
  );

  displayTools(filtered);
}

// ---------- DATABASES ----------
function loadDatabases() {
  document.getElementById("databases").innerHTML = "<p class='loading'>Loading Databases...</p>";

  fetch("http://localhost:5000/databases")
    .then(res => res.json())
    .then(data => {
      let output = "";
      data.forEach(db => {
        output += `
          <div class="card">
            <h3>${db.db_name}</h3>
            <p><b>Type:</b> ${db.db_type}</p>
            <p>${db.description}</p>
            <a href="${db.official_link}" target="_blank">
              <button>Visit Database</button>
            </a>
          </div>
        `;
      });
      document.getElementById("databases").innerHTML = output;
    });
}

// ---------- CAREERS ----------
function loadCareers() {
  document.getElementById("careers").innerHTML = "<p class='loading'>Loading Careers...</p>";

  fetch("http://localhost:5000/careers")
    .then(res => res.json())
    .then(data => {
      let output = "";
      data.forEach(c => {
        output += `
          <div class="card">
            <h3>${c.role_name}</h3>
            <p><b>Skills Required:</b> ${c.skills_required}</p>
            <p><b>Roadmap:</b> ${c.roadmap}</p>
            <p><b>Salary:</b> ${c.salary_range}</p>
          </div>
        `;
      });
      document.getElementById("careers").innerHTML = output;
    });
}

// ---------- JOBS ----------
let jobsData = [];

function loadJobs() {
  document.getElementById("jobs").innerHTML = "<p class='loading'>Loading Jobs...</p>";

  fetch("http://localhost:5000/jobs")
    .then(res => res.json())
    .then(data => {
      jobsData = data;
      displayJobs(jobsData);
    });
}

function displayJobs(data) {
  let output = "";
  data.forEach(job => {
    output += `
      <div class="card">
        <h3>${job.job_title}</h3>
        <p><b>Company:</b> ${job.company}</p>
        <p><b>Location:</b> ${job.location}</p>
        <p><b>Skills:</b> ${job.skills_required}</p>
        <p><b>Posted Date:</b> ${job.posted_date}</p>
        <a href="${job.apply_link}" target="_blank">
          <button>Apply</button>
        </a>
      </div>
    `;
  });
  document.getElementById("jobs").innerHTML = output;
}

function searchJobs() {
  let value = document.getElementById("searchJob").value.toLowerCase();

  let filtered = jobsData.filter(j =>
    j.job_title.toLowerCase().includes(value) ||
    j.company.toLowerCase().includes(value) ||
    j.location.toLowerCase().includes(value)
  );

  displayJobs(filtered);
}

// ---------- ROADMAP ----------
function loadRoadmap() {
  document.getElementById("roadmap").innerHTML = "<p class='loading'>Loading Roadmap...</p>";

  fetch("http://localhost:5000/roadmap")
    .then(res => res.json())
    .then(data => {
      let output = "";
      data.forEach(r => {
        output += `
          <div class="card">
            <h3>${r.topic_name}</h3>
            <p><b>Level:</b> ${r.level}</p>
            <p>${r.description}</p>
            <a href="${r.resource_link}" target="_blank">
              <button>Open Resource</button>
            </a>
          </div>
        `;
      });
      document.getElementById("roadmap").innerHTML = output;
    });
}