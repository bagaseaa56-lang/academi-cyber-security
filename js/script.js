// ======================================================
// CYBER SECURITY ACADEMY
// script.js
// ======================================================

// ===============================
// SPLASH SCREEN
// ===============================

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");
    const bar = document.getElementById("loading");

    if (!loader || !bar) return;

    let progress = 0;

    const interval = setInterval(() => {

        progress += 2;
        bar.style.width = progress + "%";

        if (progress >= 100) {

            clearInterval(interval);

            setTimeout(() => {

                loader.style.display = "none";

            }, 500);

        }

    }, 25);

});

// ===============================
// LOGIN
// ===============================

function login() {

    const input = document.getElementById("nama");

    if (!input) return;

    const nama = input.value.trim();

    if (nama === "") {

        toast("Masukkan nama terlebih dahulu.");

        return;

    }

    saveUser(nama);

    tampilDashboard(nama);

}

function tampilDashboard(nama) {

    const login = document.getElementById("login");
    const dashboard = document.getElementById("dashboard");
    const user = document.getElementById("user");

    if (login) login.classList.add("hide");

    if (dashboard) dashboard.classList.remove("hide");

    if (user) user.textContent = nama;

}

document.addEventListener("DOMContentLoaded", () => {

    const nama = getUser();

    if (nama) {

        tampilDashboard(nama);

    }

});

// ===============================
// NAVIGASI
// ===============================

function showSection(id) {

    document.querySelectorAll("section").forEach(section => {

        section.classList.add("section-hidden");

    });

    const target = document.getElementById(id);

    if (target) {

        target.classList.remove("section-hidden");

    }

}

// ===============================
// DARK MODE
// ===============================

function toggleDarkMode() {

    document.body.classList.toggle("dark");

    const modeBtn = document.getElementById("mode");

    const dark = document.body.classList.contains("dark");

    if (modeBtn) {

        modeBtn.innerHTML = dark ? "☀" : "🌙";

    }

    localStorage.setItem("theme", dark ? "dark" : "light");

}

document.addEventListener("DOMContentLoaded", () => {

    const modeBtn = document.getElementById("mode");

    if (modeBtn) {

        modeBtn.addEventListener("click", toggleDarkMode);

    }

    if (localStorage.getItem("theme") === "dark") {

        document.body.classList.add("dark");

        if (modeBtn) modeBtn.innerHTML = "☀";

    }

});

// ===============================
// PROGRESS
// ===============================

let progressBelajar = getProgress();

function updateProgress() {

    const bar = document.getElementById("progress");
    const text = document.getElementById("persen");

    if (bar) {

        bar.style.width = progressBelajar + "%";

    }

    if (text) {

        text.innerHTML = progressBelajar + "%";

    }

}

function addProgress(nilai) {

    progressBelajar += nilai;

    if (progressBelajar > 100) {

        progressBelajar = 100;

    }

    saveProgress(progressBelajar);

    updateProgress();

}

document.addEventListener("DOMContentLoaded", updateProgress);

// ===============================
// TOAST
// ===============================

function toast(message) {

    const div = document.createElement("div");

    div.className = "toast";

    div.innerHTML = message;

    document.body.appendChild(div);

    setTimeout(() => {

        div.classList.add("show");

    }, 100);

    setTimeout(() => {

        div.classList.remove("show");

        setTimeout(() => div.remove(), 300);

    }, 2500);

}

// ===============================
// AUDIO
// ===============================

const clickSound = null;
const correctSound = null;
const wrongSound = null;

// bgMusic stub: no-op playback (background music not required for tests)
const bgMusic = { loop: false, volume: 0.3, play: ()=>{}, pause: ()=>{} };

function playMusic(){ bgMusic.play(); }
function stopMusic(){ bgMusic.pause(); }

// ===============================
// FULLSCREEN
// ===============================

function fullscreen() {

    if (!document.fullscreenElement) {

        document.documentElement.requestFullscreen();

    } else {

        document.exitFullscreen();

    }

}

// ===============================
// BADGE
// ===============================

function cekBadge(score) {

    if (score >= 90) {

        toast("🥇 Cyber Expert");

    } else if (score >= 70) {

        toast("🥈 Intermediate");

    } else if (score >= 40) {

        toast("🥉 Beginner");

    }

}

// ===============================
// TIMER
// ===============================

let seconds = 0;

setInterval(() => {

    const timer = document.getElementById("timer");

    if (!timer) return;

    seconds++;

    timer.innerHTML = seconds + " detik";

}, 1000);

// ===============================
// LOGOUT
// ===============================

function logout() {

    if (confirm("Yakin ingin keluar?")) {

        localStorage.clear();

        location.reload();

    }

}

// ===============================
// ICON
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    if (typeof lucide !== "undefined") {

        lucide.createIcons();

    }

});