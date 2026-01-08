// ----------------- TOGGLE SIDEBAR -----------------
function toggleMenu() {
    const sidebar = document.getElementById("sidebar");
    sidebar.style.left = sidebar.style.left === "0px" ? "-260px" : "0px";
}

// ----------------- DASHBOARD SUBMENU TOGGLE -----------------
function toggleDashboardMenu() {
    const submenu = document.getElementById("dashboardSubmenu");
    submenu.style.display = submenu.style.display === "block" ? "none" : "block";
}

// ----------------- LOAD DASHBOARD MENU BY ROLE -----------------
document.addEventListener("DOMContentLoaded", () => {

    const role = sessionStorage.getItem("role");
    const submenu = document.getElementById("dashboardSubmenu");

    if (!submenu) return;

    let menuHTML = `
        <a href="/dashboard.html">📍 Overview</a>
    `;

    if (role === "CITIZEN") {
        menuHTML += `
            <a href="/help-request.html">🆘 Request Help</a>
        `;
    }

    if (role === "RESPONDER") {
        menuHTML += `
            <a href="/responder-requests.html">🚑 Help Requests</a>
            <a href="/rescue-operations.html">🚨 Rescue Operations</a>
        `;
    }

    if (role === "ADMIN") {
        menuHTML += `
            <a href="/rescue-operations.html">🚨 Rescue Operations</a>
        `;
    }

    submenu.innerHTML = menuHTML;
});

document.addEventListener("DOMContentLoaded", () => {
    const role = sessionStorage.getItem("role");
    const reportsMenu = document.getElementById("reportsMenu");

    if (reportsMenu && role !== "ADMIN") {
        reportsMenu.style.display = "none";
    }
});
