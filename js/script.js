/* =========================================================
   GET ELEMENTS
========================================================= */

const introPage =
    document.getElementById("introPage");

const videoPage =
    document.getElementById("videoPage");

const giftPage =
    document.getElementById("giftPage");

const letterPage =
    document.getElementById("letterPage");


const beginJourney =
    document.getElementById("beginJourney");


const memoryVideo =
    document.getElementById("memoryVideo");

const videoLoading =
    document.getElementById("videoLoading");


const openGift =
    document.getElementById("openGift");

const giftContainer =
    document.getElementById("giftContainer");

const closedGift =
    document.getElementById("closedGift");


const giftLetterPreview =
    document.getElementById("giftLetterPreview");


const letter =
    document.getElementById("letter");

const letterScroll =
    document.getElementById("letterScroll");

const scrollGuide =
    document.getElementById("scrollGuide");


const birthdayMusic =
    document.getElementById("birthdayMusic");

const fireworksMusic =
    document.getElementById("fireworksMusic");


const celebrationLayer =
    document.getElementById("celebrationLayer");


/* =========================================================
   DEBUG
========================================================= */

console.log(
    "================================="
);

console.log(
    "Birthday website loaded."
);

console.log(
    "introPage:",
    introPage
);

console.log(
    "videoPage:",
    videoPage
);

console.log(
    "memoryVideo:",
    memoryVideo
);

console.log(
    "giftPage:",
    giftPage
);

console.log(
    "letterPage:",
    letterPage
);

console.log(
    "beginJourney:",
    beginJourney
);

console.log(
    "giftContainer:",
    giftContainer
);

console.log(
    "closedGift:",
    closedGift
);

console.log(
    "giftLetterPreview:",
    giftLetterPreview
);

console.log(
    "letter:",
    letter
);

console.log(
    "birthdayMusic:",
    birthdayMusic
);

console.log(
    "fireworksMusic:",
    fireworksMusic
);

console.log(
    "celebrationLayer:",
    celebrationLayer
);

console.log(
    "================================="
);


/* =========================================================
   SHOW PAGE
========================================================= */

function showPage(pageToShow) {

    const pages = [

        introPage,
        videoPage,
        giftPage,
        letterPage

    ];


    pages.forEach(
        function (page) {

            if (!page) {
                return;
            }


            page.classList.remove(
                "active"
            );

        }
    );


    if (pageToShow) {

        pageToShow.classList.add(
            "active"
        );

    }

}


/* =========================================================
   INITIAL STATE
========================================================= */

showPage(
    introPage
);


if (giftContainer) {

    giftContainer.classList.remove(
        "open"
    );

}


if (letter) {

    letter.classList.remove(
        "show"
    );

}


if (letterScroll) {

    letterScroll.scrollTop = 0;

}


if (scrollGuide) {

    scrollGuide.classList.remove(
        "hidden"
    );

}


/* =========================================================
   START BIRTHDAY MUSIC
========================================================= */

function startBirthdayMusic() {

    if (!birthdayMusic) {

        console.error(
            "birthdayMusic element not found."
        );

        return;

    }


    birthdayMusic.volume =
        0.45;


    const playPromise =
        birthdayMusic.play();


    if (
        playPromise !== undefined
    ) {

        playPromise.catch(
            function (error) {

                console.warn(
                    "Birthday music could not start:",
                    error
                );

            }
        );

    }

}


/* =========================================================
   BEGIN JOURNEY
   INTRO → VIDEO
========================================================= */

if (beginJourney) {

    beginJourney.addEventListener(
        "click",
        function () {

            console.log(
                "Begin Journey clicked."
            );


            /*
             * Start birthday music.
             *
             * This happens because the
             * user directly clicked the button.
             */

            startBirthdayMusic();


            /*
             * Move to video page.
             */

            showVideoPage();

        }
    );

}


/* =========================================================
   SHOW VIDEO PAGE
========================================================= */

function showVideoPage() {

    if (!videoPage) {

        console.error(
            "videoPage not found."
        );

        showPage(
            giftPage
        );

        return;

    }


    console.log(
        "Opening memory video..."
    );


    /*
     * Show video page.
     */

    showPage(
        videoPage
    );


    /*
     * Reset video to beginning.
     */

    if (memoryVideo) {

        memoryVideo.currentTime =
            0;


        /*
         * Hide loading text once
         * browser starts loading.
         */

        if (videoLoading) {

            videoLoading.textContent =
                "✨ A little memory before the surprise...";

        }


        /*
         * Start video.
         *
         * Because this function is called
         * directly from the Begin Journey
         * click, browser autoplay restrictions
         * should allow it.
         */

        const playPromise =
            memoryVideo.play();


        if (
            playPromise !== undefined
        ) {

            playPromise.catch(
                function (error) {

                    console.warn(
                        "Video autoplay could not start:",
                        error
                    );


                    /*
                     * Fallback message.
                     */

                    if (videoLoading) {

                        videoLoading.textContent =
                            "▶ Click the video to continue";

                    }

                }
            );

        }

    }

}


/* =========================================================
   VIDEO ENDED
   VIDEO → GIFT
========================================================= */

if (memoryVideo) {

    memoryVideo.addEventListener(
        "ended",
        function () {

            console.log(
                "Memory video finished."
            );


            /*
             * Small pause after the video
             * before showing the gift.
             */

            setTimeout(
                function () {

                    showGiftPage();

                },
                500
            );

        }
    );

}


/* =========================================================
   VIDEO ERROR
========================================================= */

if (memoryVideo) {

    memoryVideo.addEventListener(
        "error",
        function () {

            console.error(
                "Memory video could not be loaded."
            );


            /*
             * If video fails to load,
             * don't leave the user stuck.
             */

            if (videoLoading) {

                videoLoading.textContent =
                    "The surprise is ready... ✨";

            }


            setTimeout(
                function () {

                    showGiftPage();

                },
                1500
            );

        }
    );

}


/* =========================================================
   SHOW GIFT PAGE
========================================================= */

function showGiftPage() {

    console.log(
        "Showing gift page..."
    );


    /*
     * Stop video.
     */

    if (memoryVideo) {

        memoryVideo.pause();

    }


    /*
     * Show gift page.
     */

    showPage(
        giftPage
    );


    /*
     * Make sure gift is closed
     * whenever we arrive here.
     */

    if (giftContainer) {

        giftContainer.classList.remove(
            "open"
        );

    }


    /*
     * Restore gift button.
     */

    if (openGift) {

        openGift.style.opacity =
            "1";

        openGift.style.pointerEvents =
            "auto";

    }

}


/* =========================================================
   OPEN GIFT
========================================================= */

function openTheGift() {

    if (!giftContainer) {

        console.error(
            "giftContainer not found."
        );

        return;

    }


    /*
     * Prevent opening twice.
     */

    if (
        giftContainer.classList.contains(
            "open"
        )
    ) {

        return;

    }


    console.log(
        "Opening magical gift..."
    );


    /*
     * Open the gift.
     */

    giftContainer.classList.add(
        "open"
    );


    /*
     * Play fireworks sound.
     */

    playFireworksSound();


    /*
     * Create visual fireworks.
     */

    createFireworks();


    /*
     * Hide gift button.
     */

    if (openGift) {

        openGift.style.opacity =
            "0";

        openGift.style.pointerEvents =
            "none";

    }


    /*
     * Let the letter preview rise
     * before moving to the full letter.
     */

    setTimeout(
        function () {

            transitionToFullLetter();

        },
        1250
    );

}


/* =========================================================
   GIFT BUTTON
========================================================= */

if (openGift) {

    openGift.addEventListener(
        "click",
        function () {

            openTheGift();

        }
    );

}


/* =========================================================
   CLICK CLOSED GIFT
========================================================= */

if (closedGift) {

    closedGift.addEventListener(
        "click",
        function () {

            openTheGift();

        }
    );

}


/* =========================================================
   LETTER TRANSITION
========================================================= */

function transitionToFullLetter() {

    console.log(
        "Letter has risen from the gift."
    );


    setTimeout(
        function () {

            showLetter();

        },
        180
    );

}


/* =========================================================
   FIREWORKS / CRACKER SOUND
========================================================= */

function playFireworksSound() {

    if (!fireworksMusic) {

        console.error(
            "fireworksMusic element not found."
        );

        return;

    }


    fireworksMusic.currentTime =
        0;


    fireworksMusic.volume =
        0.85;


    const playPromise =
        fireworksMusic.play();


    if (
        playPromise !== undefined
    ) {

        playPromise.catch(
            function (error) {

                console.warn(
                    "Fireworks sound could not play:",
                    error
                );

            }
        );

    }

}


/* =========================================================
   VISUAL FIREWORKS
========================================================= */

function createFireworks() {

    if (!celebrationLayer) {

        console.warn(
            "celebrationLayer not found."
        );

        return;

    }


    createFireworkBurst(
        "25%",
        "25%"
    );


    createFireworkBurst(
        "75%",
        "25%"
    );


    setTimeout(
        function () {

            createFireworkBurst(
                "50%",
                "20%"
            );

        },
        250
    );


    setTimeout(
        function () {

            createFireworkBurst(
                "35%",
                "35%"
            );


            createFireworkBurst(
                "65%",
                "35%"
            );

        },
        500
    );

}


/* =========================================================
   SINGLE FIREWORK BURST
========================================================= */

function createFireworkBurst(
    left,
    top
) {

    if (!celebrationLayer) {

        return;

    }


    const particleCount =
        35;


    for (
        let i = 0;
        i < particleCount;
        i++
    ) {

        const particle =
            document.createElement(
                "div"
            );


        particle.className =
            "firework-particle";


        particle.style.left =
            left;


        particle.style.top =
            top;


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            80 +
            Math.random() *
            180;


        const x =
            Math.cos(angle) *
            distance;


        const y =
            Math.sin(angle) *
            distance;


        particle.style.setProperty(
            "--x",
            x + "px"
        );


        particle.style.setProperty(
            "--y",
            y + "px"
        );


        celebrationLayer.appendChild(
            particle
        );


        setTimeout(
            function () {

                particle.remove();

            },
            1200
        );

    }

}


/* =========================================================
   SHOW FULL LETTER
========================================================= */

function showLetter() {

    console.log(
        "Opening full birthday letter..."
    );


    showPage(
        letterPage
    );


    if (letterScroll) {

        letterScroll.scrollTop =
            0;

    }


    if (scrollGuide) {

        scrollGuide.classList.remove(
            "hidden"
        );

    }


    requestAnimationFrame(
        function () {

            requestAnimationFrame(
                function () {

                    if (letter) {

                        letter.classList.add(
                            "show"
                        );

                    }


                    updateScrollGuide();

                }
            );

        }
    );

}


/* =========================================================
   SCROLL GUIDE
========================================================= */

function updateScrollGuide() {

    if (
        !letterScroll ||
        !scrollGuide
    ) {

        return;

    }


    const scrollable =
        letterScroll.scrollHeight >
        letterScroll.clientHeight +
        5;


    const atTop =
        letterScroll.scrollTop <=
        5;


    if (
        scrollable &&
        atTop
    ) {

        scrollGuide.classList.remove(
            "hidden"
        );

    } else {

        scrollGuide.classList.add(
            "hidden"
        );

    }

}


/* =========================================================
   LETTER SCROLL EVENT
========================================================= */

if (letterScroll) {

    letterScroll.addEventListener(
        "scroll",
        function () {

            updateScrollGuide();

        },
        {
            passive: true
        }
    );

}


/* =========================================================
   WINDOW LOAD
========================================================= */

window.addEventListener(
    "load",
    function () {

        updateScrollGuide();

    }
);


/* =========================================================
   EXTRA FLOATING SPARKLES
========================================================= */

function createSparkle() {

    const sparkle =
        document.createElement(
            "div"
        );


    sparkle.textContent =
        "✦";


    sparkle.style.position =
        "fixed";


    sparkle.style.left =
        Math.random() * 100 + "%";


    sparkle.style.top =
        Math.random() * 100 + "%";


    sparkle.style.color =
        "#ffd85c";


    sparkle.style.fontSize =
        (
            8 +
            Math.random() * 14
        ) + "px";


    sparkle.style.pointerEvents =
        "none";


    sparkle.style.zIndex =
        "4";


    sparkle.style.textShadow =
        "0 0 12px #ffd85c";


    sparkle.style.opacity =
        "0";


    sparkle.style.transition =
        "all 2.5s ease";


    document.body.appendChild(
        sparkle
    );


    requestAnimationFrame(
        function () {

            sparkle.style.opacity =
                "1";


            sparkle.style.transform =
                "translateY(-30px) scale(1.4)";

        }
    );


    setTimeout(
        function () {

            sparkle.style.opacity =
                "0";

        },
        1700
    );


    setTimeout(
        function () {

            sparkle.remove();

        },
        2600
    );

}


setInterval(
    createSparkle,
    900
);


/* =========================================================
   KEYBOARD SUPPORT
========================================================= */

document.addEventListener(
    "keydown",
    function (event) {


        /*
         * INTRO PAGE
         */

        if (

            event.key === "Enter" &&

            introPage &&

            introPage.classList.contains(
                "active"
            )

        ) {

            if (beginJourney) {

                beginJourney.click();

            }

        }


        /*
         * VIDEO PAGE
         *
         * Space / Enter can start
         * the video if autoplay failed.
         */

        if (

            (
                event.key === "Enter" ||
                event.key === " "
            ) &&

            videoPage &&

            videoPage.classList.contains(
                "active"
            )

        ) {

            event.preventDefault();


            if (memoryVideo) {

                const playPromise =
                    memoryVideo.play();


                if (
                    playPromise !== undefined
                ) {

                    playPromise.catch(
                        function () {

                            console.warn(
                                "Video could not be played."
                            );

                        }
                    );

                }

            }

        }


        /*
         * GIFT PAGE
         */

        if (

            (
                event.key === "Enter" ||
                event.key === " "
            ) &&

            giftPage &&

            giftPage.classList.contains(
                "active"
            )

        ) {

            event.preventDefault();


            openTheGift();

        }

    }
);