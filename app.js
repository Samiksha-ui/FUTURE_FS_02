let allLeads = [];

async function loadLeads() {
  const res = await fetch("/api/leads");
  allLeads = await res.json();

  render(allLeads);
}

function render(data) {

  let newCount = 0, contacted = 0, converted = 0;

  document.getElementById("leads").innerHTML = data.map(l => {

    if (l.status === "new") newCount++;
    if (l.status === "contacted") contacted++;
    if (l.status === "converted") converted++;

    return `
      <div class="card lead">
        <div>
          <b>${l.name}</b> (${l.email})<br>
          <small>🕒 ${new Date(l.id).toLocaleString()}</small><br><br>
          <small>📝 ${l.notes || "No notes"}</small>
        </div>

        <div>
          <span class="status ${l.status}">${l.status}</span><br><br>

          <button onclick="updateStatus(${l.id}, 'contacted')">Contacted</button>
          <button onclick="updateStatus(${l.id}, 'converted')">Converted</button>
        </div>
      </div>
    `;
  }).join("");

  document.getElementById("stats").innerHTML = `
    <div>📊 Total: ${data.length}</div>
    <div>🟠 New: ${newCount}</div>
    <div>🔵 Contacted: ${contacted}</div>
    <div>🟢 Converted: ${converted}</div>
  `;
}

async function addLead() {
  const name = document.getElementById("name").value;
  const email = document.getElementById("email").value;

  await fetch("/api/leads", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ name, email })
  });

  loadLeads();
}

async function updateStatus(id, status) {
  await fetch(`/api/leads/${id}`, {
    method: "PUT",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ status })
  });

  loadLeads();
}

function filterLeads() {
  const val = document.getElementById("search").value.toLowerCase();

  const filtered = allLeads.filter(l =>
    l.name.toLowerCase().includes(val) ||
    l.email.toLowerCase().includes(val)
  );

  render(filtered);
}

loadLeads();
