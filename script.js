const API_URL = "https://fitness-egaz.onrender.com/clients";

let editingId = null;
let allClients = [];

// ==============================
// LOAD CLIENTS WHEN PAGE LOADS
// ==============================
window.onload = showClients;


// ==============================
// FETCH & DISPLAY CLIENTS
// ==============================
async function showClients() {
    try {
        const response = await fetch(API_URL);
        const clients = await response.json();

        allClients = clients;
        renderClients(clients);

    } catch (error) {
        console.error("Error fetching clients:", error);
    }
}


// ==============================
// RENDER CLIENTS TO UI
// ==============================
function renderClients(clients) {

    const container = document.getElementById("clientList");
    const counter = document.getElementById("clientCount");

    container.innerHTML = "";
    counter.textContent = `Total Clients: ${clients.length}`;

    clients.forEach(client => {
        container.innerHTML += `
            <div class="client-item">
                <span>${client.name} - ${client.weight} kg</span>
                <div class="client-actions">
                    <button onclick="deleteClient('${client._id}')">Delete</button>
                    <button onclick="editClient('${client._id}', '${client.name}', ${client.weight})">Edit</button>
                </div>
            </div>
        `;
    });
}


// ==============================
// ADD CLIENT
// ==============================
async function addClient() {

    const name = document.getElementById("nameInput").value.trim();
    const weight = document.getElementById("weightInput").value.trim();

    if (!name || !weight) {
        alert("Please enter name and weight");
        return;
    }

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, weight })
        });

        clearInputs();
        showClients();

    } catch (error) {
        console.error("Error adding client:", error);
    }
}


// ==============================
// DELETE CLIENT
// ==============================
async function deleteClient(id) {

    if (!id) return;

    try {
        await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        showClients();

    } catch (error) {
        console.error("Error deleting client:", error);
    }
}


// ==============================
// EDIT CLIENT
// ==============================
function editClient(id, name, weight) {

    document.getElementById("nameInput").value = name;
    document.getElementById("weightInput").value = weight;

    editingId = id;

    document.getElementById("mainButton").textContent = "Update Client";
}


// ==============================
// UPDATE CLIENT
// ==============================
async function updateClient() {

    const name = document.getElementById("nameInput").value.trim();
    const weight = document.getElementById("weightInput").value.trim();

    if (!name || !weight) {
        alert("Please enter name and weight");
        return;
    }

    try {
        await fetch(`${API_URL}/${editingId}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, weight })
        });

        editingId = null;
        document.getElementById("mainButton").textContent = "Add Client";

        clearInputs();
        showClients();

    } catch (error) {
        console.error("Error updating client:", error);
    }
}


// ==============================
// SMART MAIN BUTTON
// ==============================
function handleMainButton() {
    if (editingId !== null) {
        updateClient();
    } else {
        addClient();
    }
}


// ==============================
// SEARCH FILTER
// ==============================
function filterClients() {

    const searchValue = document
        .getElementById("searchInput")
        .value
        .toLowerCase();

    const filtered = allClients.filter(client =>
        client.name.toLowerCase().includes(searchValue)
    );

    renderClients(filtered);
}


// ==============================
// CLEAR INPUTS
// ==============================
function clearInputs() {
    document.getElementById("nameInput").value = "";
    document.getElementById("weightInput").value = "";
}