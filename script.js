const FIREBASE_URL = "https://trendgear-dashboard-default-rtdb.firebaseio.com/customers.json";

let customersArray = [];
let currentPage = 1;
const recordsPerPage = 5;

const tableBody = document.getElementById("tableBody");
const btnPrev = document.getElementById("btnPrev");
const btnNext = document.getElementById("btnNext");
const pageIndicator = document.getElementById("pageIndicator");
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

async function fetchCustomersData() {
    try {
        const response = await fetch(FIREBASE_URL);
        
        if (!response.ok) {
            throw new Error(`HTTP Error: ${response.status}`);
        }
        
        const data = await response.json();
        
        if (!data) {
            tableBody.innerHTML = `<tr><td colspan="11" class="loading">No se encontraron datos en la base de datos.</td></tr>`;
            return;
        }

        customersArray = Object.keys(data).map(key => ({
            id: key,
            ...data[key]
        }));

        renderTable();
        
    } catch (error) {
        console.error(error);
        tableBody.innerHTML = `<tr><td colspan="11" class="loading" style="color: #ff4d4d;">Error al cargar datos. Verifique la conexión con la base de datos.</td></tr>`;
    }
}

function renderTable() {
    const startIndex = (currentPage - 1) * recordsPerPage;
    const endIndex = startIndex + recordsPerPage;
    const paginatedItems = customersArray.slice(startIndex, endIndex);
    
    tableBody.innerHTML = "";

    if (paginatedItems.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="11" class="loading">No hay registros que mostrar.</td></tr>`;
        return;
    }

    paginatedItems.forEach(customer => {
        const row = document.createElement("tr");
        const badgeClass = customer.membershipStatus ? customer.membershipStatus.toLowerCase() : 'silver';
        
        const avatarUrl = `https://ui-avatars.com/api/?name=${encodeURIComponent(customer.name || 'NN')}&background=random&color=fff`;

        row.innerHTML = `
            <td><strong>${customer.customerId || 'N/A'}</strong></td>
            <td>
                <img src="${avatarUrl}" alt="Avatar" class="avatar">
                ${customer.name || 'N/A'}
            </td>
            <td>${customer.email || 'N/A'}</td>
            <td>${customer.productPurchased || 'N/A'}</td>
            <td>${customer.purchaseDate || 'N/A'}</td>
            <td>$${customer.amountSpent ? Number(customer.amountSpent).toFixed(2) : '0.00'}</td>
            <td>${customer.age || 'N/A'}</td>
            <td>${customer.city || 'N/A'}</td>
            <td>${customer.paymentMethod || 'N/A'}</td>
            <td>${customer.lastLoginDate || 'N/A'}</td>
            <td><span class="badge ${badgeClass}">${customer.membershipStatus || 'Regular'}</span></td>
        `;
        tableBody.appendChild(row);
    });

    updatePaginationControls();
}

function updatePaginationControls() {
    const totalPages = Math.ceil(customersArray.length / recordsPerPage);
    pageIndicator.textContent = `Página ${currentPage} de ${totalPages || 1}`;
    btnPrev.disabled = (currentPage === 1);
    btnNext.disabled = (currentPage >= totalPages || totalPages === 0);
}

btnPrev.addEventListener("click", () => {
    if (currentPage > 1) {
        currentPage--;
        renderTable();
    }
});

btnNext.addEventListener("click", () => {
    const totalPages = Math.ceil(customersArray.length / recordsPerPage);
    if (currentPage < totalPages) {
        currentPage++;
        renderTable();
    }
});

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

document.addEventListener("DOMContentLoaded", fetchCustomersData);