document.documentElement.classList.add("js");

// Footer year
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Mobile navigation
const toggle = document.querySelector(".nav-toggle");
const menu = document.getElementById("nav-links");

if (toggle && menu) {
    toggle.addEventListener("click", () => {
        const open = menu.classList.toggle("open");
        toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach((link) =>
        link.addEventListener("click", () => {
            menu.classList.remove("open");
            toggle.setAttribute("aria-expanded", "false");
        })
    );
}

// Reveal on scroll
const targets = document.querySelectorAll(
    ".section .container > *, .project-card, .skill-group"
);
targets.forEach((el) => el.classList.add("reveal"));

if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                e.target.classList.add("visible");
                io.unobserve(e.target);
            }
        });
    }, { threshold: 0.1 });
    targets.forEach((el) => io.observe(el));
} else {
    targets.forEach((el) => el.classList.add("visible"));
}

// Highlight the current section in the navigation
const links = document.querySelectorAll(".nav-links a[href^='#']");
if ("IntersectionObserver" in window) {
    const navIO = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
            if (e.isIntersecting) {
                links.forEach((l) =>
                    l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id)
                );
            }
        });
    }, { rootMargin: "-30% 0px -60% 0px" });
    document.querySelectorAll("main section[id]").forEach((s) => navIO.observe(s));
}
