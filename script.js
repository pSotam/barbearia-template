/* =========================================================
   ELEMENTS
   ========================================================= */

const header =
    document.getElementById("header");

const menuToggle =
    document.getElementById("menu-toggle");

const navigation =
    document.getElementById("nav");

const navigationLinks =
    document.querySelectorAll("nav a");


/* =========================================================
   HEADER ON SCROLL
   ========================================================= */

function updateHeader() {

    if (window.scrollY > 50) {

        header.classList.add("scrolled");

    } else {

        header.classList.remove("scrolled");

    }

}


window.addEventListener(
    "scroll",
    updateHeader
);


updateHeader();


/* =========================================================
   MOBILE MENU
   ========================================================= */

if (menuToggle && navigation) {

    menuToggle.addEventListener(
        "click",
        () => {

            const isOpen =
                navigation.classList.toggle("active");


            menuToggle.setAttribute(
                "aria-expanded",
                isOpen
            );

        }
    );

}


/* =========================================================
   CLOSE MENU AFTER CLICK
   ========================================================= */

navigationLinks.forEach(link => {

    link.addEventListener(
        "click",
        () => {

            if (navigation) {

                navigation.classList.remove(
                    "active"
                );

            }


            if (menuToggle) {

                menuToggle.setAttribute(
                    "aria-expanded",
                    "false"
                );

            }

        }
    );

});


/* =========================================================
   CURRENT YEAR
   ========================================================= */

const year =
    document.getElementById("year");


if (year) {

    year.textContent =
        new Date().getFullYear();

}


/* =========================================================
   SMOOTH SCROLL
   ========================================================= */

const internalLinks =
    document.querySelectorAll(
        'a[href^="#"]'
    );


internalLinks.forEach(link => {

    link.addEventListener(
        "click",
        event => {

            const targetId =
                link.getAttribute("href");


            if (
                !targetId ||
                targetId === "#"
            ) {
                return;
            }


            const target =
                document.querySelector(targetId);


            if (!target) {
                return;
            }


            event.preventDefault();


            target.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }
    );

});