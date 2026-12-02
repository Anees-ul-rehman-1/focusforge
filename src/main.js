const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebar-toggle");
const profileBtn = document.getElementById("profileBtn");
const profileMenu = document.getElementById("profile-menu");


toggleBtn.addEventListener("click", () => {
    let isCollapsed = sidebar.dataset.collapsed == "true";

    sidebar.dataset.collapsed = !isCollapsed;
    localStorage.setItem("isCollapsed", !isCollapsed);
    toggleBtn.setAttribute("aria-expanded", isCollapsed);
});

profileBtn.addEventListener("click", () => {
    profileMenu.classList.toggle("hidden");
    profileMenu.classList.toggle("flex");
});

