// Additional reader pages share the existing card, search and history handling.
const servicePages = [
    {
        id: "banking", category: "money", title: "Banking",
        description: "Compare bank accounts and check which documents to bring.",
        collection: "Bank Account Opening", keywords: ["banking"], steps: [],
        tasks: [["Choose a branch or online account."], ["Confirm the ID and documents you need."], ["Check fees and transfer limits."]]
    },
    {
        id: "tax-services", category: "money", title: "Tax Services",
        description: "Create a Hometax account, check your taxes or apply for a refund.",
        collection: "Tax Services", keywords: ["tax"], steps: [],
        tasks: [["Create a Hometax account if needed.", "tax-login"], ["Check your tax records.", "tax-income"], ["Check eligibility and apply for a refund.", "tax-claim"]]
    },
    {
        id: "intercity-travel", category: "transport", title: "Intercity Travel",
        description: "Find Busan Station and book train, express bus or intercity bus tickets.",
        keywords: ["KTX", "KORAIL", "KOBUS", "T-money", "Bustago", "부산역", "rail", "terminal"], steps: []
    }
];

function externalLink(label, url) {
    const link = element("a", label);
    link.href = url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    return link;
}

function openFinance(page) {
    const grid = element("div", "", "guide-grid");
    for (const guide of guides) {
        if (guide.category === "money" && guide.section === page.collection) grid.append(createCard(guide));
    }
    document.getElementById("guide-content").replaceChildren(
        element("h1", page.title), todoList(page.tasks), grid
    );
}

function coverageSummary() {
    const box = element("div", "", "coverage");
    box.dataset.topic = "health";
    const list = document.createElement("dl");
    // The NHIS table publishes patient co-payments. Show the complementary insured share.
    for (const [label, copay] of [
        ["Local clinics", 30], ["Pharmacies", 30], ["Hospitals", 40],
        ["General hospitals in urban areas", 50], ["Tertiary hospitals", 60], ["Inpatient treatment", 20]
    ]) {
        const row = document.createElement("div");
        row.append(element("dt", label), element("dd", (100 - copay) + "%"));
        list.append(row);
    }
    box.append(element("h2", "How much does health insurance cover?"),
        element("p", "Standard NHIS share of eligible expenses. The first five rates are for outpatient care."),
        list, element("p", "Actual coverage varies by treatment and eligibility. Non-covered services and extra charges can increase what you pay."),
        externalLink("NHIS benefits and co-payments ↗", "https://www.nhis.or.kr/english/wbheaa02600m01.do"));
    return box;
}

function openTravel(page) {
    const address = "부산광역시 동구 중앙대로 206";
    const station = element("div", "", "travel-block");
    const photo = guideImage("images/stage-leaving-korea.jpg", "Busan Station entrance at dusk");
    const korean = element("p", address);
    korean.lang = "ko";
    const copy = element("button", "Copy address");
    copy.type = "button";
    copy.setAttribute("aria-live", "polite");
    copy.onclick = () => copyBusanAddress(copy, korean);
    const destination = encodeURIComponent("부산역 " + address);
    station.append(element("h2", "Busan Station (부산역)"), photo,
        element("p", "206 Jungang-daero, Dong-gu, Busan."), korean,
        externalLink("Naver Map ↗", "https://map.naver.com/p/search/" + destination),
        externalLink("Directions ↗", "https://www.google.com/maps/dir/?api=1&destination=" + destination),
        copy, element("h2", "Train and KTX tickets"),
        externalLink("Book with KORAIL ↗", "https://www.korail.com/global/eng/main"));
    const bus = element("div", "", "travel-block");
    bus.append(element("h2", "Express and intercity bus tickets"),
        element("p", "Busan Station is a railway station. For buses, go to the departure terminal shown on your bus ticket."),
        externalLink("KOBUS · Express buses ↗", "https://www.kobus.co.kr"),
        externalLink("T-money · Intercity buses ↗", "https://txbus.t-money.co.kr"),
        externalLink("Bustago · Intercity buses ↗", "https://www.bustago.or.kr"));
    const credit = externalLink("Station photo on Unsplash ↗", stages.find(stage => stage.id === "leaving-korea").source);
    credit.className = "stage-credit";
    document.getElementById("guide-content").replaceChildren(element("h1", page.title),
        todoList([["Choose a train or bus."], ["Check the departure station or terminal."], ["Book your ticket and save the confirmation."]]),
        station, bus, credit);
}

document.getElementById("share-site").onclick = async () => {
    const status = document.getElementById("share-status");
    const field = document.getElementById("share-url");
    const url = new URL(location.pathname, location.href).href;
    field.hidden = true;
    status.textContent = "";
    if (navigator.share) {
        try {
            await navigator.share({ title: "Student Navigator", url });
            return;
        } catch (error) {
            if (error.name === "AbortError") return;
        }
    }
    try {
        await navigator.clipboard.writeText(url);
        status.textContent = "Website link copied.";
    } catch {
        field.value = url;
        field.hidden = false;
        field.focus();
        field.select();
        status.textContent = "Copy the selected website link.";
    }
};
