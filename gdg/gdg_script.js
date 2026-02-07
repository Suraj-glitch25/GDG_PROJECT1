
const $ = (sel) => document.querySelector(sel);

document.addEventListener("DOMContentLoaded", () => {
  
  $("#year").textContent = new Date().getFullYear();

  const form = $("#registrationForm");
  const successEl = $("#successMessage");
  const savedContainer = $("#savedRegistrations");


  renderSaved();

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const data = {
      name: $("#name").value.trim(),
      email: $("#email").value.trim(),
      phone: $("#phone").value.trim(),
      city: $("#city").value.trim(),
      interests: $("#interests").value,
      message: $("#message").value.trim(),
      timestamp: new Date().toISOString()
    };

   
    clearErrors();

  
    let valid = true;

    if (!data.name) {
      setError("#nameError", "Please enter your full name.");
      valid = false;
    }
    if (!data.email || !/^\S+@\S+\.\S+$/.test(data.email)) {
      setError("#emailError", "Enter a valid email address.");
      valid = false;
    }
    if (!data.phone || !/^[0-9]{10}$/.test(data.phone)) {
      setError("#phoneError", "Enter a 10-digit phone number (digits only).");
      valid = false;
    }
    if (!data.city) {
      setError("#cityError", "City is required.");
      valid = false;
    }
    if (!data.interests) {
      setError("#interestsError", "Select an area of interest.");
      valid = false;
    }

    if (!valid) return;

  
    const existing = JSON.parse(localStorage.getItem("shg_registrations") || "[]");
    existing.push(data);
    localStorage.setItem("shg_registrations", JSON.stringify(existing));

 
    successEl.hidden = false;
    successEl.scrollIntoView({ behavior: "smooth", block: "center" });

    
    form.reset();

   
    renderSaved();
  });

  function setError(sel, msg) {
    const el = $(sel);
    el.textContent = msg;
  }

  function clearErrors() {
    ["#nameError","#emailError","#phoneError","#cityError","#interestsError"].forEach((id) => {
      $(id).textContent = "";
    });
    successEl.hidden = true;
  }

  function renderSaved() {
    const registrations = JSON.parse(localStorage.getItem("shg_registrations") || "[]");
    if (!registrations.length) {
      savedContainer.innerHTML = "<p>No registrations saved on this device yet.</p>";
      return;
    }
    savedContainer.innerHTML = registrations
      .slice()
      .reverse()
      .map((r, i) => {
        const when = new Date(r.timestamp).toLocaleString();
        return `
          <div class="saved-card">
            <strong>${r.name}</strong> — ${r.city}
            <div><strong>Email:</strong> ${r.email} | <strong>Phone:</strong> ${r.phone}</div>
            <div><strong>Interest:</strong> ${labelForInterest(r.interests)}</div>
            ${r.message ? `<div><strong>Message:</strong> ${escapeHTML(r.message)}</div>` : ""}
            <div class="muted"><small>Saved: ${when}</small></div>
          </div>
        `;
      })
      .join("");
  }

  function labelForInterest(val) {
    switch (val) {
      case "financial-literacy": return "Financial literacy & savings";
      case "health-awareness": return "Health awareness";
      case "parenting": return "Parenting & family support";
      case "recovery": return "Recovery support";
      case "entrepreneurship": return "Local entrepreneurship";
      default: return val;
    }
  }

  function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;document.addEventListener("DOMContentLoaded", () => {
  const membersBtn = document.getElementById("membersBtn");
  const membersSection = document.getElementById("membersSection");

  
  const memberData = {
    name: "Ananya Sharma",
    id: "SHG2025",
    loanApproved: true
  };


  document.getElementById("memberName").textContent = memberData.name;
  document.getElementById("memberId").textContent = memberData.id;
  document.getElementById("loanStatus").textContent = memberData.loanApproved ? "Approved ✅" : "Pending ⏳";

 
  membersBtn.addEventListener("click", () => {
    membersSection.hidden = !membersSection.hidden;
    membersBtn.textContent = membersSection.hidden ? "Members" : "Close Members";
  });
});

    return div.innerHTML;
  }
});


function searchTable() {
  let input = document.getElementById("searchInput").value.toLowerCase();
  let table = document.getElementById("shgTable");
  let rows = table.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    let cells = rows[i].getElementsByTagName("td");
    let match = false;

    for (let j = 0; j < cells.length; j++) {
      if (cells[j].innerText.toLowerCase().includes(input)) {
        match = true;
        break;
      }
    }

    rows[i].style.display = match ? "" : "none";
  }
}

function resetSearch() {
  document.getElementById("searchInput").value = "";
  let table = document.getElementById("shgTable");
  let rows = table.getElementsByTagName("tr");

  for (let i = 1; i < rows.length; i++) {
    rows[i].style.display = "";
  }
}









import { GoogleGenerativeAI } from "https://esm.run/@google/generative-ai";

// 1. Configuration - Use your secure API Key
const API_KEY = "AIzaSyCNJDlaEESHexhIEgAGXVDaamlRdKpqkXE"; 

// 2. The Main AI Logic
async function runMentorAI() {
    const inputField = document.getElementById("ai-promptInput");
    const outputDiv = document.getElementById("ai-output");
    const btn = document.getElementById("ai-submitBtn");

    const input = inputField.value.trim();

    if (!input) {
        alert("Please type a question for the mentor.");
        return;
    }

    // Set UI to loading state
    outputDiv.style.display = "block";
    outputDiv.innerHTML = "Connecting to the SHG network... ⏳";
    btn.disabled = true;

    try {
        const genAI = new GoogleGenerativeAI(API_KEY);
        
        // Initializing the 2026 stable model
        const model = genAI.getGenerativeModel({ 
            model: "gemini-3-flash-preview",
            systemInstruction: "You are a rural development expert. Help SHG volunteers empower local women through digital links, inter-group lending, and collective growth. Keep advice practical and supportive."
        });

        const result = await model.generateContent(input);
        const response = await result.response;
        
        // Display the result
        outputDiv.innerHTML = "<strong>Mentor Advice:</strong><br>" + response.text();
    } catch (error) {
        outputDiv.innerHTML = "<strong>Error:</strong> " + error.message;
        console.error("AI Error:", error);
    } finally {
        btn.disabled = false;
    }
}

// 3. Initialize when the page loads
document.addEventListener("DOMContentLoaded", () => {
    // Attach click event to the button
    const submitBtn = document.getElementById("ai-submitBtn");
    if (submitBtn) {
        submitBtn.addEventListener("click", runMentorAI);
    }

    // Set the current year in footer
    const yearSpan = document.getElementById("year");
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }
});