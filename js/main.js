const carousel = document.querySelector("[data-carousel]");

if (carousel) {
    const slides = [...carousel.querySelectorAll(".carousel-slide")];
    const dots = [...carousel.querySelectorAll("[data-carousel-to]")];
    const currentLabel = carousel.querySelector("[data-carousel-current]");
    let activeIndex = 0;

    function showSlide(index) {
        activeIndex = (index + slides.length) % slides.length;

        slides.forEach((slide, slideIndex) => {
            const isActive = slideIndex === activeIndex;
            slide.hidden = !isActive;
            slide.classList.toggle("is-active", isActive);
        });

        dots.forEach((dot, dotIndex) => {
            const isActive = dotIndex === activeIndex;
            dot.classList.toggle("is-active", isActive);

            if (isActive) {
                dot.setAttribute("aria-current", "true");
            } else {
                dot.removeAttribute("aria-current");
            }
        });

        currentLabel.textContent = String(activeIndex + 1).padStart(2, "0");
    }

    carousel.querySelector("[data-carousel-prev]").addEventListener("click", () => {
        showSlide(activeIndex - 1);
    });

    carousel.querySelector("[data-carousel-next]").addEventListener("click", () => {
        showSlide(activeIndex + 1);
    });

    dots.forEach((dot) => {
        dot.addEventListener("click", () => {
            showSlide(Number(dot.dataset.carouselTo));
        });
    });

    carousel.addEventListener("keydown", (event) => {
        if (event.key === "ArrowLeft") {
            showSlide(activeIndex - 1);
        } else if (event.key === "ArrowRight") {
            showSlide(activeIndex + 1);
        }
    });
}

const seedOutput = document.querySelector("#world-seed");
const generateSeedButton = document.querySelector("#generate-seed");
const copySeedButton = document.querySelector("#copy-seed");
const seedMessage = document.querySelector("#seed-message");

if (seedOutput && generateSeedButton && copySeedButton && seedMessage) {
    generateSeedButton.addEventListener("click", () => {
        const seed = Math.floor(Math.random() * 2_000_000_001) - 1_000_000_000;
        seedOutput.textContent = String(seed);
        seedMessage.textContent = "New seed generated. Try it in a new world.";
    });

    copySeedButton.addEventListener("click", async () => {
        const seed = seedOutput.textContent.trim();

        try {
            if (navigator.clipboard && window.isSecureContext) {
                await navigator.clipboard.writeText(seed);
            } else {
                const temporaryInput = document.createElement("textarea");
                temporaryInput.value = seed;
                temporaryInput.style.position = "fixed";
                temporaryInput.style.opacity = "0";
                document.body.append(temporaryInput);
                temporaryInput.select();
                const copied = document.execCommand("copy");
                temporaryInput.remove();

                if (!copied) {
                    throw new Error("Clipboard copy failed");
                }
            }

            seedMessage.textContent = "Seed copied to clipboard.";
        } catch {
            seedMessage.textContent = "Copy unavailable — select the seed and copy it manually.";
        }
    });
}
