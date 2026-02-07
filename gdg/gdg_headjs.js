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

const requests = [
  { state: "Uttar Pradesh", district: "Gorakhpur", volunteer: "Amit Singh", amount: 50000, reason: "Need funds for women training program" },
  { state: "Bihar", district: "Patna", volunteer: "Kiran Das", amount: 30000, reason: "Support for micro-loans to members" },
  { state: "Maharashtra", district: "Pune", volunteer: "Rahul Patil", amount: 45000, reason: "Medical aid for SHG families" },
  { state: "Kerala", district: "Kochi", volunteer: "Faisal P.", amount: 25000, reason: "Funds for skill development workshops" },
  { state: "Gujarat", district: "Ahmedabad", volunteer: "Sneha Patel", amount: 40000, reason: "Entrepreneurship training for women" },
  { state: "Punjab", district: "Amritsar", volunteer: "Harpreet Singh", amount: 35000, reason: "Agricultural equipment support" },
  { state: "Tamil Nadu", district: "Chennai", volunteer: "Lakshmi Iyer", amount: 60000, reason: "SHG expansion and new member onboarding" },
  { state: "West Bengal", district: "Kolkata", volunteer: "Sourav Das", amount: 28000, reason: "Education support for SHG children" },
  { state: "Rajasthan", district: "Jaipur", volunteer: "Pooja Joshi", amount: 32000, reason: "Handicraft promotion and training" },
  { state: "Madhya Pradesh", district: "Bhopal", volunteer: "Anil Verma", amount: 37000, reason: "Healthcare support for SHG families" }
];


function showRequests(state) {
  const panel = document.getElementById("requestPanel");
  const list = document.getElementById("requestList");
  list.innerHTML = "";

  const filtered = requests.filter(req => req.state === state);

  if (filtered.length > 0) {
    filtered.forEach(req => {
      const li = document.createElement("li");
      li.textContent = `${req.volunteer} from ${req.district}, ${req.state} requests ₹${req.amount} for: ${req.reason}`;
      list.appendChild(li);
    });
  } else {
    const li = document.createElement("li");
    li.textContent = `No requests found for ${state}.`;
    list.appendChild(li);
  }

  panel.style.display = "block";
}


function searchTable() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const rows = document.querySelectorAll("#shgTable tr");
  rows.forEach((row, index) => {
    if (index === 0) return; 
    const cells = row.getElementsByTagName("td");
    if (cells.length > 0) {
      const region = cells[0].textContent.toLowerCase();
      const head = cells[1].textContent.toLowerCase();
      if (region.includes(input) || head.includes(input)) {
        row.style.display = "";
      } else {
        row.style.display = "none";
      }
    }
  });
}


function resetSearch() {
  document.getElementById("searchInput").value = "";
  const rows = document.querySelectorAll("#shgTable tr");
  rows.forEach(row => row.style.display = "");
}



