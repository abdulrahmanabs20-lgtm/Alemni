let burger = document.querySelector(".burger")
let menu = document.querySelector(".nav_bar")
let openLogin = document.querySelector(".open_login")
let loginForm = document.querySelector(".login_form")
let flipInner = document.querySelector(".flip_inner")
let flipBtns = document.querySelectorAll(".flip_btn")
let joinOverlay = document.querySelector(".form_join_now")
let joinCard = document.querySelector(".join_card");
let successMsg = document.querySelector(".success_msg")
let joinTriggers = document.querySelectorAll(".join")



if (burger && menu) {
    burger.addEventListener("click", () => {
        menu.classList.toggle("show");
    });

    menu.querySelectorAll("a").forEach((a) => {
        a.addEventListener("click", () => {
            if (!a.parentElement.classList.contains("has_drop")) {
                menu.classList.remove("show");
            }
        });
    });
}

document.querySelectorAll(".has_drop > a").forEach((a) => {
    a.addEventListener("click", (e) => {
        if (window.innerWidth <= 900) {
            e.preventDefault();
            a.parentElement.classList.toggle("open");
        }
    });
});

function closeLogin() {
    if (!loginForm) return;
    loginForm.classList.remove("active");
    if (flipInner) flipInner.classList.remove("flipped");
}

if (loginForm && flipInner) {
    if (openLogin) {
        openLogin.addEventListener("click", () => {
            flipInner.classList.remove("flipped");
            loginForm.classList.add("active");
        });
    }

    loginForm.querySelectorAll(".close").forEach((btn) => {
        btn.addEventListener("click", closeLogin);
    });

    loginForm.addEventListener("click", (e) => {
        if (e.target === loginForm) closeLogin();
    });

    flipBtns.forEach((btn) => {
        btn.addEventListener("click", (e) => {
            e.preventDefault();
            flipInner.classList.toggle("flipped");
        });
    });

}

let successTimer;

function openJoin() {
    if (joinOverlay) joinOverlay.classList.add("active");
}

function closeJoin() {
    if (!joinOverlay) return;
    joinOverlay.classList.remove("active");
    clearTimeout(successTimer);
    if (successMsg) successMsg.classList.remove("show");
}

if (joinOverlay) {
    joinTriggers.forEach((btn) => {
        btn.addEventListener("click", () => openJoin());
    });

    joinOverlay.querySelectorAll(".close").forEach((btn) => {
        btn.addEventListener("click", closeJoin);
    });

    joinOverlay.addEventListener("click", (e) => {
        if (e.target === joinOverlay) closeJoin();
    });
}

if (joinCard && successMsg) {
    joinCard.addEventListener("submit", (e) => {
        e.preventDefault();

        successMsg.textContent = "Booking request sent successfully ✅";
        successMsg.classList.add("show");
        joinCard.reset();

        clearTimeout(successTimer);
        successTimer = setTimeout(() => {
            successMsg.classList.remove("show");
        }, 3000);
    });
}
