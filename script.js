// CityFix - script.js
// Complaints are saved in the browser using localStorage

var stages = ["Submitted", "In Review", "In Progress", "Resolved"];

// get all complaints from localStorage
function getComplaints() {
  var data = localStorage.getItem("complaints");

  if (data == null) {
    // first time: add some sample complaints
    var sample = [
      { id: "CF-100001", category: "Pothole", location: "Station Road, Virar West", description: "Big pothole near the bus stop.", status: "In Progress", date: "2026-12-01" },
      { id: "CF-100002", category: "Garbage", location: "Market Lane, Nalasopara", description: "Garbage not collected for 5 days.", status: "Submitted", date: "2026-12-05" },
      { id: "CF-100003", category: "Streetlight", location: "Lake View Colony, Vasai", description: "Three streetlights are not working.", status: "Resolved", date: "2026-11-28" }
    ];
    saveComplaints(sample);
    return sample;
  }

  return JSON.parse(data);
}

// save complaints back to localStorage
function saveComplaints(list) {
  localStorage.setItem("complaints", JSON.stringify(list));
}

// returns the coloured status label
function getBadge(status) {
  var cssClass = status.replace(" ", "-");
  return "<span class='badge " + cssClass + "'>" + status + "</span>";
}

// stops users from injecting html in the text boxes
function cleanText(text) {
  var div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}


// ---------- mobile menu ----------
var menuBtn = document.getElementById("menuBtn");
if (menuBtn) {
  menuBtn.addEventListener("click", function () {
    document.getElementById("navLinks").classList.toggle("open");
  });
}


// ---------- home page counts ----------
if (document.getElementById("totalCount")) {
  var all = getComplaints();
  var resolved = 0;

  for (var i = 0; i < all.length; i++) {
    if (all[i].status == "Resolved") {
      resolved++;
    }
  }

  document.getElementById("totalCount").textContent = all.length;
  document.getElementById("resolvedCount").textContent = resolved;
  document.getElementById("pendingCount").textContent = all.length - resolved;
}


// ---------- report page ----------
var form = document.getElementById("complaintForm");
if (form) {
  var descBox = document.getElementById("description");

  // show how many characters are typed
  descBox.addEventListener("input", function () {
    document.getElementById("charCount").textContent = descBox.value.length + " / 300";
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    var name = document.getElementById("name").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var category = document.getElementById("category").value;
    var location = document.getElementById("location").value.trim();
    var description = descBox.value.trim();

    var ok = true;

    // clear old errors
    document.getElementById("nameError").textContent = "";
    document.getElementById("phoneError").textContent = "";
    document.getElementById("categoryError").textContent = "";
    document.getElementById("locationError").textContent = "";
    document.getElementById("descError").textContent = "";

    // validation
    if (!/^[A-Za-z ]{3,50}$/.test(name)) {
      document.getElementById("nameError").textContent = "Enter a valid name (only letters, minimum 3).";
      ok = false;
    }
    if (!/^[6-9][0-9]{9}$/.test(phone)) {
      document.getElementById("phoneError").textContent = "Enter a valid 10 digit mobile number.";
      ok = false;
    }
    if (category == "") {
      document.getElementById("categoryError").textContent = "Please select a category.";
      ok = false;
    }
    if (location.length < 5) {
      document.getElementById("locationError").textContent = "Location must be at least 5 characters.";
      ok = false;
    }
    if (description.length < 15) {
      document.getElementById("descError").textContent = "Description must be at least 15 characters.";
      ok = false;
    }

    if (ok == false) {
      return;
    }

    // create ticket id and save
    var ticketId = "CF-" + Math.floor(100000 + Math.random() * 900000);

    var complaint = {
      id: ticketId,
      category: category,
      location: location,
      description: description,
      status: "Submitted",
      date: new Date().toISOString().slice(0, 10)
    };

    var list = getComplaints();
    list.unshift(complaint);
    saveComplaints(list);

    var result = document.getElementById("result");
    result.className = "message success";
    result.innerHTML = "Complaint submitted. Your Ticket ID is <b>" + ticketId + "</b>. " +
      "<a href='track.html?id=" + ticketId + "'>Click here to track it</a>";

    form.reset();
    document.getElementById("charCount").textContent = "0 / 300";
  });
}


// ---------- track page ----------
function showComplaint(id) {
    var output = document.getElementById("trackResult");
    var list = getComplaints();
    var found = null;

    for (var i = 0; i < list.length; i++) {
      if (list[i].id == id) {
        found = list[i];
      }
    }

    if (found == null) {
      output.innerHTML = "<p class='message fail'>No complaint found with this Ticket ID.</p>";
      return;
    }

    // build the 4 steps
    var currentStep = stages.indexOf(found.status);
    var stepsHtml = "";
    for (var j = 0; j < stages.length; j++) {
      var cls = "step";
      if (j <= currentStep) {
        cls = "step done";
      }
      stepsHtml += "<div class='" + cls + "'><div class='dot'>" + (j + 1) + "</div>" + stages[j] + "</div>";
    }

    output.innerHTML =
      "<div class='card'>" +
      "<h3>" + found.id + " " + getBadge(found.status) + "</h3>" +
      "<div class='steps'>" + stepsHtml + "</div>" +
      "<p><b>Category:</b> " + cleanText(found.category) + "</p>" +
      "<p><b>Location:</b> " + cleanText(found.location) + "</p>" +
      "<p><b>Description:</b> " + cleanText(found.description) + "</p>" +
      "<p><b>Date:</b> " + found.date + "</p>" +
      "</div>";
}

var trackForm = document.getElementById("trackForm");
if (trackForm) {
  trackForm.addEventListener("submit", function (e) {
    e.preventDefault();
    var id = document.getElementById("ticketId").value.trim().toUpperCase();
    showComplaint(id);
  });

  // if link has ?id=CF-xxxxxx then search automatically
  var urlId = new URLSearchParams(window.location.search).get("id");
  if (urlId) {
    urlId = urlId.trim().toUpperCase();
    document.getElementById("ticketId").value = urlId;
    showComplaint(urlId);
  }
}


// ---------- public issues page ----------
var issueBody = document.getElementById("issueBody");

function showTable() {
    var cat = document.getElementById("filterCategory").value;
    var status = document.getElementById("filterStatus").value;
    var list = getComplaints();
    var rows = "";

    for (var i = 0; i < list.length; i++) {
      var c = list[i];

      // skip if it does not match the filters
      if (cat != "" && c.category != cat) continue;
      if (status != "" && c.status != status) continue;

      // dropdown to change status
      var options = "";
      for (var j = 0; j < stages.length; j++) {
        var selected = "";
        if (stages[j] == c.status) {
          selected = "selected";
        }
        options += "<option " + selected + ">" + stages[j] + "</option>";
      }

      rows += "<tr>" +
        "<td>" + c.id + "</td>" +
        "<td>" + cleanText(c.category) + "</td>" +
        "<td>" + cleanText(c.location) + "</td>" +
        "<td>" + getBadge(c.status) + "</td>" +
        "<td><select onchange=\"changeStatus('" + c.id + "', this.value)\">" + options + "</select></td>" +
        "</tr>";
    }

    if (rows == "") {
      rows = "<tr><td colspan='5'>No complaints found.</td></tr>";
    }

    issueBody.innerHTML = rows;
}

function changeStatus(id, newStatus) {
    var list = getComplaints();
    for (var i = 0; i < list.length; i++) {
      if (list[i].id == id) {
        list[i].status = newStatus;
      }
    }
    saveComplaints(list);
    showTable();
}

if (issueBody) {
  document.getElementById("filterCategory").addEventListener("change", showTable);
  document.getElementById("filterStatus").addEventListener("change", showTable);
  showTable();
}
