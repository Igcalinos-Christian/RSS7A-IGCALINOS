// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});
navLinks.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => navLinks.classList.remove("open"));
});

// Dark / Light theme toggle
const themeToggle = document.getElementById("themeToggle");
const html = document.documentElement;
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
    html.setAttribute("data-theme", savedTheme);
    themeToggle.textContent = savedTheme === "light" ? "🌙" : "☀️";
}

themeToggle.addEventListener("click", () => {
    const current = html.getAttribute("data-theme");
    const next = current === "dark" ? "light" : "dark";
    html.setAttribute("data-theme", next);
    localStorage.setItem("theme", next);
    themeToggle.textContent = next === "light" ? "🌙" : "☀️";
});

// Copy email button
const copyBtn = document.getElementById("copyEmailBtn");
copyBtn.addEventListener("click", async () => {
    const email = copyBtn.getAttribute("data-email");
    try {
    await navigator.clipboard.writeText(email);
    const original = copyBtn.textContent;
    copyBtn.textContent = "Copied! ✓";
    setTimeout(() => {
        copyBtn.textContent = original;
    }, 2000);
    } catch {
    window.location.href = `mailto:${email}`;
    }
});