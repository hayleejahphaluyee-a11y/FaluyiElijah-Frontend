
// Select the hamburger button and navigation links
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");

// Check if the elements exist
if (menuBtn && navLinks) {

    // Open and close the menu
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("active");

        // Update accessibility state
        const isOpen = navLinks.classList.contains("active");
        menuBtn.setAttribute("aria-expanded", isOpen);
    });

    // Close menu when a navigation link is clicked
    document.querySelectorAll(".nav-links a").forEach(link => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuBtn.setAttribute("aria-expanded", "false");
        });
    });

} else {
    console.error("Menu button or navigation links not found!");
}

// Update copyright year
document.getElementById("year").textContent =
    new Date().getFullYear();
