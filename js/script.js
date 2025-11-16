
// LOGIN FORM VALIDATION + EVENT


const loginForm = document.getElementById("loginForm");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const errorMsg = document.getElementById("errorMsg");

// Jalankan event login hanya jika form login ada di halaman
if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const email = emailInput.value.trim();
        const password = passwordInput.value.trim();

        // CEK KOSONG
        if (email === "" || password === "") {
            errorMsg.textContent = "Email dan password tidak boleh kosong!";
            return;
        }

        // VALIDASI SUKSES
        alert("Login berhasil!");
        window.location.href = "dashboard.html";
    });
}

// DATA DASHBOARD

// Dummy Summary Data
const summary = {
    totalProducts: 120,
    totalSales: 85,
    totalRevenue: 12500000
};

// Format Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Load Data to Dashboard Cards
function loadSummaryData() {
    if (document.getElementById('totalProducts')) {
        document.getElementById('totalProducts').textContent = summary.totalProducts;
        document.getElementById('totalSales').textContent = summary.totalSales;
        document.getElementById('totalRevenue').textContent = formatRupiah(summary.totalRevenue);
    }
}

// Button Navigasi
function lihatDataProduk() {
    window.location.href = "products.html";
}

// Sidebar Active Highlight
const sidebarIcons = document.querySelectorAll('.sidebar-icon');

if (sidebarIcons.length > 0) {
    sidebarIcons.forEach(icon => {
        icon.addEventListener('click', function () {
            sidebarIcons.forEach(i => i.classList.remove('active'));
            this.classList.add('active');
        });
    });
}

// Load data ketika halaman siap
window.addEventListener('DOMContentLoaded', () => {
    loadSummaryData();
});



// DATA PRODUCT


const products = [
    { id: 1, name: "Kopi Gayo", price: 25000, stock: 50 },
    { id: 2, name: "Teh Hitam", price: 18000, stock: 30 },
    { id: 3, name: "Coklat Aceh", price: 30000, stock: 20 }
];

// Format Rupiah
function formatRupiah(angka) {
    return 'Rp ' + angka.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// LOAD DATA KE TABEL
function loadProducts() {
    const tbody = document.getElementById("productTableBody");
    tbody.innerHTML = "";  // hapus isi sebelum render ulang

    products.forEach((product, index) => {
        const row = `
            <tr>
                <td>${index + 1}</td>
                <td>${product.name}</td>
                <td>${formatRupiah(product.price)}</td>
                <td>${product.stock}</td>
                <td class="aksi">
                    <i class="fas fa-edit edit" onclick="editProduct(${product.id})"></i>
                    <i class="fas fa-trash delete" onclick="deleteProduct(${product.id})"></i>
                </td>
            </tr>
        `;
        tbody.innerHTML += row;
    });
}

// EDIT Produk
function editProduct(id) {
    const product = products.find(p => p.id === id);
    alert("Edit produk: " + product.name);
}

// HAPUS Produk
function deleteProduct(id) {
    if (confirm("Yakin hapus produk ini?")) {
        const index = products.findIndex(p => p.id === id);
        products.splice(index, 1); // hapus

        loadProducts(); // refresh tabel
    }
}

// Load product table hanya jika halaman punya tabel produk
document.addEventListener("DOMContentLoaded", () => {
    const tbody = document.getElementById("productTableBody");
    if (tbody) {
        loadProducts();
    }
});

