window.onload = () => {
    const name = sessionStorage.getItem("name");
    const email = sessionStorage.getItem("email");
    const role = sessionStorage.getItem("role");

    if (!email) {
        alert("Please login first");
        window.location.href = "/index.html";
        return;
    }

    document.getElementById("name").textContent = name || "User";
    document.getElementById("email").textContent = email;
    document.getElementById("role").textContent = role;
};

function logout() {
    sessionStorage.clear();
    alert("Logged out successfully");
    window.location.href = "/index.html";
}
