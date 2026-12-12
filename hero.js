(() => {
    const hero = document.querySelector(".hero");
    const photos = hero.querySelectorAll(".hero-art img");
    const points = hero.querySelectorAll(".hero-points ul");
    const toggle = hero.querySelector(".hero-toggle");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let paused = reduce.matches;
    let current = 0;
    let timer;

    function schedule() {
        clearTimeout(timer);
        if (!paused && !document.hidden && !hero.closest("[hidden]")) {
            timer = setTimeout(() => show((current + 1) % photos.length), 6000);
        }
    }

    function show(index) {
        if (current !== index) {
            // Fade over an opaque outgoing photo to keep the exposure steady.
            photos.forEach((photo, i) => {
                photo.classList.toggle("previous", i === current);
                photo.classList.toggle("active", i === index);
                points[i].classList.toggle("active", i === index);
                points[i].setAttribute("aria-hidden", String(i !== index));
            });
            current = index;
        }
        schedule();
    }

    function setPaused(value) {
        paused = value;
        hero.classList.toggle("paused", paused);
        toggle.setAttribute("aria-label", paused ? "Play slideshow" : "Pause slideshow");
        hero.querySelector(".hero-points").setAttribute("aria-live", paused ? "polite" : "off");
        schedule();
    }

    toggle.onclick = () => setPaused(!paused);
    reduce.addEventListener("change", event => { if (event.matches) setPaused(true); });
    document.addEventListener("visibilitychange", schedule);
    new MutationObserver(schedule).observe(hero.closest("main"), { attributes: true, attributeFilter: ["hidden"] });
    setPaused(paused);
})();
