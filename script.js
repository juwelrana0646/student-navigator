
let guides = [];
let currentCategory = "all";
let listAll = false;
const statusText = document.getElementById("status");
const retry = document.getElementById("retry");
const clearFilters = document.getElementById("clear");
const categories = document.querySelectorAll("[data-category]");
const topicPaths = {
    all: "M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z",
    university: "M2 9l10-5 10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7",
    health: "M9 3h6v6h6v6h-6v6H9v-6H3V9h6z",
    visa: "M5 3h13a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5z M9 10a3.5 3.5 0 1 0 7 0a3.5 3.5 0 1 0-7 0 M9 10h7 M10 17h5",
    transport: "M5 17V6q0-3 7-3t7 3v11q0 2-2 2H7q-2 0-2-2z M5 7h14 M5 13h14 M7 19v2 M17 19v2 M8 16h1 M15 16h1",
    money: "M20 8H6a2 2 0 0 1 0-4h11v4 M4 6v12a2 2 0 0 0 2 2h14V8 M20 12h-4a2 2 0 0 0 0 4h4",
    apps: "M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2z M10 5h4 M11 19h2",
    housing: "M2 11 12 3l10 8 M5 9v12h5v-7h4v7h5V9",
    utilities: "M14 2 4 14h7l-1 8 10-13h-7z",
    work: "M3 7h18v13H3z M9 7V4h6v3 M3 11q9 5 18 0 M12 13v3"
};

function topicIcon(topic) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "topic-icon");
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("d", topicPaths[topic] || topicPaths.all);
    svg.append(path);
    return svg;
}

for (const button of categories) {
    button.prepend(topicIcon(button.dataset.category));
}
let ready = false;
const guideGrid = document.getElementById("guide-grid");
const tipsGrid = document.getElementById("tips-grid");
const search = document.getElementById("search");
const reader = document.getElementById("reader");
const home = document.querySelectorAll("body > header, body > main, body > footer");
const homeTitle = document.title;
history.scrollRestoration = "manual";

async function loadGuides() {
    retry.hidden = true;
    statusText.textContent = "Loading guides…";
    try {
        const response = await fetch("guides.json");
        if (!response.ok) throw new Error("Loading failed");
        const data = await response.json();
        if (!Array.isArray(data) || !data.every(guide =>
            guide?.id && guide.title && Array.isArray(guide.keywords) &&
            Array.isArray(guide.steps) && guide.steps.every(step => step?.title)
        )) throw new Error("Invalid guide data");
        guides = [...data, ...servicePages];
    } catch (error) {
        console.error(error);
        statusText.textContent = "We couldn’t load the guides. Check your connection and try again.";
        retry.hidden = false;
        return;
    }
    ready = true;
    route();
}

retry.onclick = loadGuides;

function guideImage(src, alt) {
    const image = document.createElement("img");
    image.alt = alt;
    image.loading = "lazy";
    image.onerror = () => image.remove();
    image.src = src;
    return image;
}

function createCard(guide) {
    const card = cardLink("guide", guide.id, "guide-card");
    card.dataset.topic = guide.category;
    if (guide.category === "money") card.classList.add("finance");

    if (guide.appImage) {
        const image = guideImage(guide.appImage, "");
        image.onerror = () => image.replaceWith(topicIcon(guide.category));
        card.appendChild(image);
    } else card.appendChild(topicIcon(guide.category));

    const title = document.createElement("h3");
    title.textContent = guide.title;

    const description = document.createElement("p");
    description.textContent = guide.description;

    card.append(title, description);
    if (guide.documents) {
        const status = document.createElement("p");
        status.className = "verification";
        status.textContent = guide.status;
        card.appendChild(status);
    }
    return card;
}

function renderGuides() {
    const query = search.value.toLowerCase().trim();

    const filtering = Boolean(query || currentCategory !== "all");
    clearFilters.hidden = !filtering;
    categories.forEach(button => {
        const active = button.dataset.category === currentCategory;
        button.classList.toggle("active", active);
        button.setAttribute("aria-pressed", String(active));
    });
    if (!ready) return;

    guideGrid.classList.toggle("visa-options", currentCategory === "visa");
    const filtered = guides.filter(guide => {
        // Keep direct searches and deep links available for individual finance guides.
        if (guide.category === "money" && !query && !guide.collection) return false;
        if (guide.collection && query && !guide.title.toLowerCase().includes(query)) return false;
        // The existing Mobile ID app stays available in Discover and search.
        if (currentCategory === "visa" && !guide.compact) return false;
        const text = [
            guide.title,
            guide.description,
            guide.category, guide.section, guide.category === "visa" ? "ARC immigration " + guide.steps.map(s => s.korean).join(" ") : "",
            ...guide.keywords
        ].join(" ").toLowerCase();

        return text.includes(query) &&
            (currentCategory === "all" ||
                guide.category === currentCategory);
    });

    guideGrid.replaceChildren();
    tipsGrid.replaceChildren();

    filtered.forEach(guide => {
        const grid = !listAll && !filtering && guide.type === "tip" ? tipsGrid : guideGrid;
        grid.appendChild(createCard(guide));
    });
    document.getElementById("tips").hidden = !tipsGrid.children.length;
    statusText.textContent = "";
    const daily = currentCategory === "housing";
    guideGrid.classList.toggle("busan-grid", daily);
    const tasks = topicTasks[currentCategory];
    const previousList = document.getElementById("topic-tasks");
    previousList?.remove();
    document.getElementById("coverage-summary")?.remove();
    if (tasks && !query) {
        const overview = todoList(tasks);
        overview.id = "topic-tasks";
        overview.dataset.topic = currentCategory;
        guideGrid.before(overview);
    }
    if (currentCategory === "health" && !query) {
        const summary = coverageSummary();
        summary.id = "coverage-summary";
        guideGrid.before(summary);
    }
    if (daily) return directoryGroups(query);
    if (!filtered.length) {
        if (currentCategory !== "all" && !guides.some(g => g.category === currentCategory)) {
            statusText.textContent = "No guides in this category yet. Try another category.";
        } else {
            statusText.textContent = "No matching guides. Try another search or clear filters.";
        }
    }

    document.getElementById("guide-heading").textContent =
        currentCategory === "money" ? "Money & Finance" : currentCategory === "visa" ? "Visa & Immigration" : currentCategory === "health" ? "Health Insurance" : currentCategory === "transport" ? "Transportation" : "Available Guides";
}


const stageGrid = document.getElementById("stage-grid");
const readerHome = document.getElementById("reader-home");

function navigateTo(query, fromTask = false) {
    history.replaceState({ ...history.state, listing: true, currentCategory,
        listAll, returnTo: query, fromTask, query: search.value, y: window.scrollY }, "");
    history.pushState({ fromListing: true }, "", query);
    route();
}

function stagePhoto(stage) {
    const photo = guideImage("images/stage-" + stage.id + ".jpg", stage.alt);
    photo.className = "stage-photo";
    return photo;
}

function element(tag, text, className) {
    const node = document.createElement(tag);
    node.textContent = text;
    if (className) node.className = className;
    return node;
}

function cardLink(routeName, id, className) {
    const link = element("a", "", className);
    link.href = "?" + routeName + "=" + encodeURIComponent(id);
    link.onclick = event => {
        if (!ready || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigateTo(link.search, className === "todo-link");
    };
    return link;
}

for (const stage of stages) {
    const link = cardLink("stage", stage.id, "stage-card");
    link.append(stagePhoto(stage), element("h3", stage.title), element("p", stage.description));
    stageGrid.appendChild(link);
}

function todoList(tasks) {
    const panel = element("div", "", "todo-list");
    const list = document.createElement("ul");
    for (const [label, id] of tasks) {
        const item = document.createElement("li");
        const guide = id && guideById(id);
        const directory = id && busanDirectory.find(group => group.id === id);
        if (guide || directory) {
            const link = cardLink(guide ? "guide" : "daily", id, "todo-link");
            link.textContent = label;
            item.append(link);
        } else {
            item.textContent = label;
        }
        list.append(item);
    }
    panel.append(element("h2", "To-Do List"), list);
    return panel;
}

function openStage(stage) {
    const content = document.getElementById("guide-content");
    const head = element("div", "", "stage-head");
    const intro = document.createElement("div");
    intro.append(element("h1", stage.title), element("p", stage.description));
    head.append(stagePhoto(stage), intro);
    const list = todoList(stage.tasks);
    const services = element("div", "", "stage-services");
    for (const service of stage.services) {
        const guide = guideById(service.guide);
        const url = service.host
            ? guide?.serviceLinks?.[service.guide]?.find(value => value.includes(service.host))
                || guide?.links?.find(link => link[1].includes(service.host))?.[1]
            : guide?.website;
        if (!url) continue;
        const link = element("a", service.label + " ↗");
        link.href = url;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        services.appendChild(link);
    }
    const grid = element("div", "", "guide-grid");
    for (const guide of new Set(stage.guides.map(guideById))) {
        if (guide) grid.appendChild(createCard(guide));
    }
    const credit = element("a", "Photo on Unsplash ↗", "stage-credit");
    credit.href = stage.source;
    credit.target = "_blank";
    credit.rel = "noopener noreferrer";
    content.replaceChildren(head, list, element("h2","Useful services"), services,
        element("h2","Related guides"), grid, credit);
}

readerHome.onclick = () => {
    history.pushState(null, "", location.pathname);
    resetFilters();
    route();
    window.scrollTo({ top: 0, behavior: "instant" });
};

function restoreCardFocus(container) {
    const query = history.state?.returnTo;
    if (!query) return;
    const selector = history.state.fromTask ? "a.todo-link" : "a:not(.todo-link)";
    const card = Array.from(container.querySelectorAll(selector)).find(link => link.search === query);
    card?.focus({ preventScroll: true });
}

function route() {
    if (!ready) return;
    const id = new URLSearchParams(location.search).get("guide");
    const guide = guideById(id);
    reader.classList.toggle("compact-visa", Boolean(guide?.compact));
    const stageId = new URLSearchParams(location.search).get("stage");
    const stage = stages.find(item => item.id === stageId);
    const dailyId = new URLSearchParams(location.search).get("daily");
    const directory = busanDirectory.find(group => group.id === dailyId);
    reader.classList.toggle("busan-page", Boolean(directory));
    const page = guide || stage || directory;
    reader.dataset.topic = guide?.category || (directory ? "housing" : "all");
    reader.hidden = !page;
    reader.classList.toggle("stage-page", Boolean(stage));
    home.forEach(node => node.hidden = Boolean(page));
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        const surface = page ? document.getElementById("guide-content") : document.querySelector("body > main");
        surface.animate?.([{ opacity: .65 }, { opacity: 1 }], { duration: 240, easing: "ease-out" });
    }
    if (page) {
        document.title = page.title + " | " + homeTitle;
        if (directory) openDirectory(directory);
        else if (stage) openStage(stage);
        else if (guide?.collection) openFinance(guide);
        else if (guide?.id === "intercity-travel") openTravel(guide);
        else if (guide?.compact) compactVisa(guide);
        else if (guide?.category === "health") openHealthGuide(guide);
        else openGuide(guide);
        document.getElementById("guide-content").focus({ preventScroll: true });
        restoreCardFocus(reader);
        window.scrollTo({ top: history.state?.y || 0, behavior: "instant" });
        return;
    }
    document.title = homeTitle;
    document.getElementById("guide-content").replaceChildren();
    const state = history.state;
    if (state?.listing) {
        currentCategory = state.currentCategory;
        listAll = state.listAll;
        search.value = state.query;
    }
    renderGuides();
    restoreCardFocus(document.querySelector("body > main"));
    if (state?.listing) window.scrollTo({ top: state.y, behavior: "instant" });
    else if (location.hash) document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

function leaveGuide() {
    if (history.state?.fromListing) return history.back();
    if (reader.classList.contains("busan-page")) {
        history.replaceState({ listing: true, currentCategory: "housing", listAll: true,
            query: "", y: 0 }, "", location.pathname);
        route();
        document.getElementById("guides").scrollIntoView();
        return;
    }
    history.replaceState(null, "", location.pathname);
    route();
    window.scrollTo({ top: 0, behavior: "instant" });
}

window.addEventListener("popstate", route);
document.getElementById("back").onclick = leaveGuide;
document.getElementById("close").onclick = leaveGuide;

function stepVisual(step) {
    const frame = document.createElement("div");
    frame.className = "visual";
    frame.textContent = "Screenshot pending · " + step.english;
    if (!step.image) return frame;

    const button = document.createElement("button");
    button.className = "screenshot";
    button.setAttribute("aria-expanded", "false");
    const image = new Image();
    image.alt = step.title + " — " + step.english;
    const picture = document.createElement("span");
    picture.appendChild(image);
    if (step.highlight) {
        const [x, y, width, height] = step.highlight;
        const mark = document.createElement("i");
        mark.className = x > 50 ? "target left" : x < 10 ? "target right" : "target";
        mark.setAttribute("aria-hidden", "true");
        Object.assign(mark.style, { left: x + "%", top: y + "%",
            width: width + "%", height: height + "%" });
        picture.appendChild(mark);
    }
    const caption = document.createElement("strong");
    caption.textContent = "Tap to enlarge";
    button.append(picture, caption);
    button.onclick = () => {
        const expanded = button.classList.toggle("expanded");
        button.setAttribute("aria-expanded", String(expanded));
        caption.textContent = expanded ? "Tap to shrink" : "Tap to enlarge";
        frame.scrollLeft = expanded && step.highlight
            ? button.offsetWidth * (step.highlight[0] + step.highlight[2] / 2) / 100 - frame.clientWidth / 2
            : 0;
    };
    image.onload = () => {
        if (image.naturalWidth > image.naturalHeight) button.classList.add("wide");
        frame.replaceChildren(button);
    };
    image.src = step.image;
    return frame;
}

function guideById(id) {
    return guides.find(g => g.id === id || g.aliases?.includes(id));
}

function journeyIcon(kind) {
    const shapes = {
        study: "M2 9 12 4l10 5-10 5z M6 11v6q6 5 12 0v-6 M22 9v7",
        search: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0 M15 15l6 6 M7 10h6 M10 7v6",
        work: "M3 7h18v13H3z M9 7V4h6v3 M3 11q9 5 18 0 M12 13v3",
        teach: "M4 3h16v13H4z M12 16v5 M7 21h10 M8 8h8 M8 11h4",
        research: "M9 3h6 M10 3v7l-6 10q0 1 1 1h14q1 0 1-1l-6-10V3 M8 14h8",
        residence: "M2 11 12 3l10 8 M5 9v12h5v-7h4v7h5V9",
        settle: "M12 2 4 5v6q0 7 8 11 8-4 8-11V5z M8 11l3 3 5-6"
    };
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(svg.namespaceURI, "path");
    path.setAttribute("d", shapes[kind]);
    svg.append(path);
    return svg;
}

function visaDetails(guide, code) {
    const visa = guide.visas[code];
    const details = element("div", "", "journey-details");
    const title = element("h3", code + " · " + visa.title);
    details.append(title);
    const fields = [
        ["purpose", "Purpose"], ["eligible", "Who can apply"],
        ["topik", "TOPIK requirement"], ["income", "Income / salary requirement"],
        ["points", "Points needed"], ["documents", "Main documents"],
        ["notes", "Important notes"], ["refs", "Official reference"]
    ];
    for (const [key, label] of fields) {
        if (!visa[key]) continue;
        const field = element("div", "", "journey-field");
        const items = document.createElement("ul");
        for (const value of visa[key]) {
            const item = document.createElement("li");
            if (key === "refs") {
                const [name, url] = guide.references[value];
                item.append(externalLink(name + " ↗", url));
            } else item.textContent = value;
            items.append(item);
        }
        field.append(element("h4", label), items);
        details.append(field);
    }
    const verify = element("p", "", "journey-verify");
    verify.append(element("strong", "Needs Verification"),
        " Check current requirements on the official immigration website. ",
        externalLink("Hi Korea ↗", "https://www.hikorea.go.kr/Main.pt"));
    details.append(verify);
    return details;
}

function visaJourney(guide) {
    const map = element("div", "", "journey");
    const note = element("p", "", "journey-note");
    note.append(element("strong", "General Guidance"),
        " Immigration reviews each change separately. Every arrow requires eligibility and approval. Requirements may vary by case and visa category.");
    map.append(note, element("p", "Select a visa to see requirements. Select it again to close.", "journey-hint"));

    guide.paths.forEach((codes, index) => {
        const route = element("div", "", "journey-route");
        const heading = element("h2", "");
        heading.append(element("span", String(index + 1).padStart(2, "0")), guide.routeNames[index]);
        const track = element("div", "", "journey-track");
        const panel = document.createElement("div");
        panel.id = "journey-panel-" + index;
        panel.hidden = true;
        panel.setAttribute("role", "region");
        let active;
        function collapse() {
            active?.setAttribute("aria-expanded", "false");
            active = null;
            panel.hidden = true;
            panel.replaceChildren();
        }
        for (const code of codes) {
            const visa = guide.visas[code];
            if (track.childElementCount) {
                const arrow = element("span", "→", "journey-arrow");
                arrow.setAttribute("aria-hidden", "true");
                track.append(arrow);
            }
            const button = element("button", "", "journey-stop");
            button.type = "button";
            button.dataset.kind = visa.kind;
            button.setAttribute("aria-expanded", "false");
            button.setAttribute("aria-controls", panel.id);
            button.append(journeyIcon(visa.kind), element("strong", code), element("span", visa.label));
            button.onclick = () => {
                if (active === button) return collapse();
                collapse();
                active = button;
                button.setAttribute("aria-expanded", "true");
                panel.setAttribute("aria-label", code + " requirements");
                panel.replaceChildren(visaDetails(guide, code));
                panel.hidden = false;
                if (panel.getBoundingClientRect().top > window.innerHeight - 150) {
                    route.scrollIntoView({ block: "start" });
                }
            };
            track.append(button);
        }
        route.onkeydown = event => {
            if (event.key === "Escape" && active) {
                active.focus();
                collapse();
            }
        };
        route.append(heading, track, panel);
        map.append(route);
    });
    return map;
}

function compactVisa(guide) {
    const content = document.getElementById("guide-content");
    content.replaceChildren(element("h1", guide.title));
    const list = items => {
        const ul = document.createElement("ul");
        for (const text of items) ul.append(element("li", text));
        return ul;
    };
    const link = (label, url) => {
        const a = element("a", label);
        a.href = url;
        if (url.startsWith("https:")) {
            a.target = "_blank";
            a.rel = "noopener noreferrer";
        }
        return a;
    };
    if (guide.visas) {
        content.append(visaJourney(guide));
        return;
    }
    if (guide.tasks) content.append(todoList(guide.tasks));
    if (guide.note) content.append(element("p", guide.note));
    if (guide.bullets?.length) content.append(list(guide.bullets));
    for (const [index, [name, query, address]] of (guide.maps || []).entries()) {
        const group = element("div", "", "office-links");
        const office = guide.officePhotos?.[index];
        if (office) group.append(placePhoto({ name, ...office }));
        group.append(element("strong", name));
        if (address) group.append(element("p", address));
        const term = encodeURIComponent(query);
        group.append(link("Naver Map ↗", "https://map.naver.com/p/search/" + term),
            link("KakaoMap ↗", "https://map.kakao.com/?q=" + term));
        content.append(group);
    }
    const sources = element("div", "", "office-links");
    for (const pair of guide.links) sources.append(link(...pair));
    content.append(sources);
}

// Static, non-interactive illustrations from the NHIS simulator.
// login-step01–03, login-step11 and directions-step06 show the relevant controls.
function nhisScreen(step) {
    const { view, korean } = step;
    const screen = element("div", "", "nh-screen nh-" + view);
    screen.lang = "ko";
    screen.setAttribute("role", "img");
    screen.setAttribute("aria-label", korean);
    const focus = '<b class="nh-focus"></b>';
    const faded = '<i class="nh-faded"></i>';
    const on = view === "standard" || view === "eligibility";
    const bar = '<div class="nh-bar"><strong>건강보험<span>25</span>시</strong>' +
        '<div class="nh-switch' + (on ? ' nh-on' : '') + '">' +
        (["simple", "standard"].includes(view) ? focus : '간편') +
        '</div>' + faded + '</div>';
    const tabs = '<div class="nh-tabs">홈</div>';
    const search = '<div class="nh-search">' + faded + '</div>';
    if (view === "launch") {
        screen.innerHTML = faded.repeat(2) + focus + faded.repeat(5);
    } else if (view === "methods") {
        screen.innerHTML = '<div class="nh-login-top">‹　로그인</div>' +
            '<div class="nh-sheet">' + focus +
            ['건강보험 인증서', '공동인증서', '금융인증서', '간편(민간)인증서']
                .map(name => '<span>' + name + '　›</span>').join("") + '</div>';
    } else if (view === "login") {
        screen.innerHTML = bar + tabs + '<div class="nh-prompt">' +
            focus + '하시고 서비스를 확인해 보세요 〉</div>' + search;
    } else if (view === "simple" || view === "standard") {
        screen.innerHTML = bar + (on ? '' : tabs) + faded + search;
    } else if (view === "eligibility") {
        screen.innerHTML = bar + search + '<div class="nh-list">' +
            faded.repeat(6) + focus + '</div>';
    } else {
        const tiles = [faded, faded, faded, faded, faded, faded];
        tiles[view === "pay" ? 0 : 5] = focus;
        screen.innerHTML = '<div class="nh-services"><strong>건강보험</strong>' +
            faded + tiles.join("") + '</div>';
    }
    const target = screen.querySelector(".nh-focus");
    target.textContent = korean;
    if (view === "launch") {
        const icon = guideImage("images/nhis.png", "");
        target.prepend(icon);
    }
    return screen;
}

function openHealthGuide(guide) {
    const content = document.getElementById("guide-content");
    const wrap = element("div", "", "nh-guide");
    const link = element("a", "Official NHIS simulator ↗");
    link.href = guide.simulator;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    wrap.append(element("h1", guide.title), link);
    if (guide.id === "health-check") {
        wrap.append(coverageSummary());
        wrap.append(element("p", "Eligibility shows whether you’re covered. An outstanding balance is what you still owe.", "nh-note"));
    }
    guide.steps.forEach((step, i) => {
        const figure = document.createElement("figure");
        const caption = element("figcaption", step.description);
        caption.append(element("small", "Illustrated guide based on the NHIS official simulator."));
        figure.append(element("h2", (i + 1) + ". " + step.title), nhisScreen(step), caption);
        wrap.append(figure);
    });
    if (guide.id === "health-check") {
        wrap.append(todoList([["Check your balance and pay any premium due.", "health-insurance"]]));
    }
    content.replaceChildren(wrap);
}

function openGuide(guide) {
    const content = document.getElementById("guide-content");
    content.replaceChildren();

    const title = document.createElement("h1");
    title.textContent = guide.title;

    const description = document.createElement("p");
    description.textContent = guide.description;

    title.id = "guide-title";
    if (guide.appImage) {
        const logo = guideImage(guide.appImage, "");
        if (guide.documents) logo.className = "bank-logo";
        logo.width = 64;
        logo.height = 64;
        logo.loading = "eager";
        logo.onerror = () => logo.replaceWith(topicIcon(guide.category));
        content.appendChild(logo);
    } else content.appendChild(topicIcon(guide.category));
    content.append(title, description);

    if (guide.status) {
        const note = document.createElement("p");
        note.className = "verification";
        note.textContent = guide.status;
        content.appendChild(note);
        if (guide.documents) {
            content.appendChild(todoList(guide.documents));
            if (guide.documentNote) content.append(element("p", guide.documentNote));
        }
        const links = [...guide.links];
        if (guide.map) {
            links.push(["Search Naver Map · confirm the branch", guide.map]);
            content.append(placePhoto({ ...guide, name: guide.title }));
        }
        for (const [label, url] of links) {
            const source = document.createElement("a");
            source.href = url;
            source.target = "_blank";
            source.rel = "noopener noreferrer";
            source.textContent = label + " ↗";
            source.style.display = "block";
            content.appendChild(source);
        }
    } else if (!guide.verified) {
        const notice = document.createElement("p");
        notice.textContent =
            "🚧 This guide is currently being prepared and verified.";
        notice.style.color = "#b45309";
        content.appendChild(notice);
    }

    if (guide.category === "work") {
        const reminder = document.createElement("p");
        reminder.textContent = "Get any required work permission before starting a job. An app account alone doesn’t authorize work.";
        const reference = document.createElement("a");
        reference.href = "https://studyinkorea.go.kr/en/work/aboutForeignerEmploymentSystem.do";
        reference.target = "_blank";
        reference.rel = "noopener noreferrer";
        reference.textContent = "Study in Korea — part-time work rules ↗";
        reminder.append(document.createElement("br"), reference);
        content.appendChild(reminder);
    }

    if (guide.website) {
        const link = document.createElement("a");
        link.href = guide.website;
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.textContent = guide.section === "Tax Services" ? "Open Hometax ↗" : "Visit Official Website ↗";
        content.appendChild(link);
    }

    if (guide.appLink) {
        const download = document.createElement("a");
        download.href = guide.appLink;
        download.target = "_blank";
        download.rel = "noopener noreferrer";
        download.textContent = guide.section === "Tax & Refunds" ? "Sontax · Google Play ↗" : guide.category === "work" ? "Google Play (Android) ↗" : "📲 Download Official App";
        download.style.display = "block";
        content.appendChild(download);
    }

    if (guide.iosLink) {
        const ios = document.createElement("a");
        ios.href = guide.iosLink;
        ios.target = "_blank";
        ios.rel = "noopener noreferrer";
        ios.textContent = guide.section === "Tax & Refunds" ? "Sontax · App Store ↗" : guide.category === "work" ? "App Store (iPhone) ↗" : "🍎 Download for iPhone";
        ios.style.display = "block";
        content.appendChild(ios);
    }

    if (guide.phone) {
        const phone = document.createElement("p");
        const link = document.createElement("a");
        link.href = "tel:" + guide.phone;
        link.textContent = "📞 " + guide.phone;
        phone.appendChild(link);
        content.appendChild(phone);
    }

    if (guide.id === "gpa-calculator") addGPACalculator(content);

    guide.steps.forEach((step, index) => {
        const section = document.createElement("section");
        section.className = "instruction";

        const heading = document.createElement("h2");
        heading.append(element("span", "Step " + (index + 1)), step.title);

        const text = document.createElement("p");
        text.textContent = step.description;

        section.appendChild(heading);
        if (step.verified === false) {
            const status = document.createElement("small");
            status.textContent = "Pending verification";
            status.style.color = "#92400e";
            section.appendChild(status);
        }
        section.appendChild(text);

        const label = document.createElement("mark");
        label.textContent = "→ " + step.korean + " · " + step.english;
        section.appendChild(label);
        if (step.image || (!guide.documents && guide.section !== "Tax Services")) {
            section.appendChild(stepVisual(step));
        }
        content.appendChild(section);
    });
}

function showResults() {
    listAll = true;
    renderGuides();
    document.getElementById("guides").scrollIntoView();
}

categories.forEach(button => {
    button.onclick = () => {
        currentCategory = button.dataset.category;
        if (currentCategory === "housing") {
            search.value = "";
        }
        showResults();
    };
});

search.addEventListener("input", renderGuides);
search.form.onsubmit = event => {
    event.preventDefault();
    search.blur();
    showResults();
};

function resetFilters() {
    listAll = false;
    currentCategory = "all";
    search.value = "";
    renderGuides();
}

clearFilters.onclick = () => {
    resetFilters();
    document.querySelector(".categories").scrollIntoView();
};

document.querySelector('a[href="#guides"]').onclick = showResults;
document.querySelector('a[href="#home"]').onclick = resetFilters;
document.querySelector('a[href="#tips"]').onclick = resetFilters;
loadGuides();

function addGPACalculator(content) {
    const calculator = document.createElement("div");

    calculator.innerHTML = `
        <h3>Semester GPA Calculator</h3>
        <p>Grading scale: 4.5</p>

        <div id="course-list"></div>

        <button id="add-course">+ Add Subject</button>
        <button id="calculate-gpa">Calculate GPA</button>

        <h2 id="gpa-result">GPA: -- / 4.5</h2>
        <p id="credit-result"></p>
        <small>Estimated GPA, not an official academic record.
        Exclude pass/fail-only courses.</small>
    `;

    content.appendChild(calculator);

    const courseList = calculator.querySelector("#course-list");

    function addCourse() {
        const row = document.createElement("div");
        row.className = "course-row";

        row.innerHTML = `
            <input type="text" placeholder="Subject"
                aria-label="Subject name">

            <input type="number" class="credits"
                aria-label="Credits"
                value="3" min="1" max="10">

            <select class="grade" aria-label="Grade">
                <option value="">Grade</option>
                <option value="4.5">A+</option>
                <option value="4.0">A0</option>
                <option value="3.5">B+</option>
                <option value="3.0">B0</option>
                <option value="2.5">C+</option>
                <option value="2.0">C0</option>
                <option value="1.5">D+</option>
                <option value="1.0">D0</option>
                <option value="0">F</option>
            </select>

            <button class="remove-course" aria-label="Remove subject">✕</button>
        `;

        row.querySelector(".remove-course").onclick =
            () => row.remove();

        courseList.appendChild(row);
    }

    for (let i = 0; i < 5; i++) addCourse();

    calculator.querySelector("#add-course").onclick =
        addCourse;

    calculator.querySelector("#calculate-gpa").onclick = () => {
        let totalCredits = 0;
        let totalPoints = 0;

        for (const row of courseList.children) {
            const credits = Number(
                row.querySelector(".credits").value
            );

            const grade = row.querySelector(".grade").value;

            if (grade === "") continue;

            if (!Number.isInteger(credits) ||
                credits < 1 || credits > 10) {
                alert("Please enter valid credits.");
                return;
            }

            totalCredits += credits;
            totalPoints += credits * Number(grade);
        }

        const gpa = totalCredits
            ? (totalPoints / totalCredits).toFixed(2)
            : "--";

        calculator.querySelector("#gpa-result").textContent =
            `GPA: ${gpa} / 4.5`;

        calculator.querySelector("#credit-result").textContent =
            `Total graded credits: ${totalCredits}`;
    };
}
