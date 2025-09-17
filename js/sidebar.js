// Sidebar functionality
const sidebar = document.getElementById("sidebar");
const overlay = document.getElementById("overlay");
const sidebarToggle = document.getElementById("sidebarToggle");
const closeSidebar = document.getElementById("closeSidebar");

function openSidebar() {
  sidebar.classList.add("open");
  overlay.classList.add("active");
  document.body.classList.add("sidebar-open");
}

function closeSidebarFunc() {
  sidebar.classList.remove("open");
  overlay.classList.remove("active");
  document.body.classList.remove("sidebar-open");
}

sidebarToggle.addEventListener("click", openSidebar);
closeSidebar.addEventListener("click", closeSidebarFunc);
overlay.addEventListener("click", closeSidebarFunc);

// Close sidebar when clicking outside
document.addEventListener("click", (event) => {
  if (
    sidebar.classList.contains("open") &&
    !sidebar.contains(event.target) &&
    event.target !== sidebarToggle
  ) {
    closeSidebarFunc();
  }
});
