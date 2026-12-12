const busanDirectory = [
    {
        "id": "restaurants",
        "title": "Foreign Restaurants",
        "cover": "images/busan-restaurants.jpg",
        "credit": "https://unsplash.com/photos/a-table-topped-with-different-types-of-food-dq0dAa20nL4",
        "places": [
            {
                "name": "Hello India",
                "example": "curry",
                "description": "Indian cooking near Kyungsung University.",
                "address": "부산 남구 용소로8번길 6, 3층",
                "source": "https://www.diningcode.com/profile.php?rid=KeFfnNhTRA4D"
            },
            {
                "name": "Food Paradise",
                "example": "food",
                "description": "A small restaurant on Yongso-ro 34beon-gil.",
                "address": "부산 남구 용소로34번길 25, 2층",
                "source": "https://iupche.kr/u/8439385/푸드-파라다이스(Food-Paradise)"
            },
            {
                "name": "Bengal Cuisine",
                "example": "rice",
                "description": "Bangladeshi dishes in Daeyeon.",
                "address": "부산 남구 수영로266번길 61",
                "source": "https://www.daangn.com/kr/local-profile/뱅골퀴진-vgy4i7ayqgpw/"
            }
        ]
    },
    {
        "id": "groceries",
        "title": "International Grocery Marts",
        "cover": "images/busan-groceries.jpg",
        "credit": "https://unsplash.com/photos/supermarket-aisle-with-groceries-and-produce-oxTEjCULfwQ",
        "places": [
            {
                "name": "Gunmart (건마트)",
                "example": "aisle",
                "source": "https://trb.purpleo.kr/article/80192",
                "description": "Groceries and pantry staples in Daeyeon.",
                "address": "부산 남구 용소로28번길 11-7"
            },
            {
                "name": "I Mart",
                "example": "shelves",
                "source": "https://www.data.go.kr/data/15045459/fileData.do",
                "description": "A neighborhood supermarket on UN-ro.",
                "address": "부산 남구 유엔로201번길 85"
            },
            {
                "name": "Global Mart",
                "example": "grocery",
                "source": "https://bizsurfing.com/p/598617/글로벌마트",
                "description": "International groceries on Yongso-ro 40beon-gil.",
                "address": "부산 남구 용소로40번길 25"
            },
            {
                "name": "Foreign Food Mart",
                "example": "noodles",
                "description": "Busan listing and address need confirmation before directions can be added."
            },
            {
                "name": "Daeyeon Traditional Market (대연시장)",
                "example": "market",
                "description": "Fresh produce, fish and rice cakes.",
                "address": "부산 남구 못골로 56",
                "source": "https://db114.kr/place/life/view/L05_3310000_1982331001607500005"
            }
        ]
    },
    {
        "id": "prayer",
        "title": "Mosques & Prayer Spaces",
        "cover": "images/busan-prayer.jpg",
        "credit": "https://unsplash.com/photos/a-prayer-rug-illuminated-by-a-shaft-of-light-gSDSd3VAJS0",
        "places": [
            {
                "name": "Masjid Al-Aqsa",
                "description": "Local mosque near Kyungsung University in Daeyeon-dong.",
                "address": "부산 남구 수영로298번길 37",
                "photo": "images/busan-al-aqsa.png",
                "credit": "https://halalmap.org/en/places/mosques/south-korea/busan/masjid-al-aqsa"
            },
            {
                "name": "Busan Al-Fatah Mosque",
                "description": "A mosque in Geumjeong-gu.",
                "address": "부산 금정구 금단로 113-13",
                "photo": "images/busan-al-fatah.jpg",
                "credit": "https://www.geumjeong.go.kr/tour/index.geumj?menuCd=DOM_000000412001006000"
            },
            {
                "name": "PKNU Islamic Center",
                "example": "prayer",
                "description": "PKNU Daeyeon campus. Confirm the prayer room’s building and room number with PKNU.",
                "source": "https://visitbusan.net/en/index.do?menuCd=DOM_000000303012005000",
                "address": "부산 남구 용소로 45"
            },
            {
                "name": "Faizan-e-Madina",
                "example": "mosque",
                "description": "Second-floor prayer space in Sasang-gu.",
                "address": "부산 사상구 광장로37번길 34, 2층",
                "source": "https://visitbusan.net/en/index.do?menuCd=DOM_000000303012005000"
            }
        ]
    },
    {
        "id": "shopping",
        "title": "Affordable Shopping",
        "cover": "images/busan-shopping.jpg",
        "credit": "https://unsplash.com/photos/a-narrow-street-with-shops-and-signs-on-it-W3se4_AvBrc",
        "places": [
            {
                "name": "Daiso Kyungsung University",
                "description": "Study supplies and dorm essentials.",
                "address": "부산 남구 수영로 306",
                "photo": "images/daiso-kyungsung.webp",
                "credit": "https://place.udanax.org/p/826093/%EB%8B%A4%EC%9D%B4%EC%86%8C%20%EB%B6%80%EC%82%B0%EA%B2%BD%EC%84%B1%EB%8C%80%EC%A0%90"
            },
            {
                "name": "Daiso Munhyeon",
                "description": "Household basics in Munhyeon.",
                "address": "부산 남구 수영로 45",
                "photo": "images/daiso-munhyeon.jpg",
                "credit": "https://rockpin.ai/en/Nam-gu-Busan/shopping/daiso-busan-munhyeon-branch"
            },
            {
                "name": "Fooden Mart",
                "description": "Groceries at Fooden’s Kyungsung branch.",
                "address": "부산 남구 수영로266번길 7",
                "photo": "images/busan-fooden.png",
                "credit": "https://info.fooden.com/store/info"
            }
        ]
    }
];

// Temporary illustrations only. Set a listing's photo and credit to replace its example.
const examplePhotos = {
    signing: ["Signing financial documents", "https://unsplash.com/photos/hands-signing-a-document-on-a-desk-WTgGFO_gGW8"],
    waiting: ["Customers waiting for an appointment", "https://unsplash.com/photos/two-people-waiting-in-an-office-lobby-c6XeKLniqPw"],
    desk: ["Customer completing a form at a service counter", "https://unsplash.com/photos/man-signs-document-at-a-service-counter-eLnrrITCy6Q"],
    reception: ["An office reception area", "https://unsplash.com/photos/a-modern-lobby-with-reception-desk-and-waiting-area-dDC4ig-ZFyk"],
    passport: ["An open passport with immigration stamps", "https://unsplash.com/photos/a-book-on-a-table-LPdaW746WAw"],
    curry: ["Curry with flatbread", "https://unsplash.com/photos/a-table-topped-with-bowls-of-food-and-a-tortilla-eDeQShbbGZs"],
    food: ["South Asian dishes served in clay bowls", "https://unsplash.com/photos/a-spread-of-indian-food-in-clay-pots-AQ_tgzujXzE"],
    rice: ["Chicken biryani with rice", "https://unsplash.com/photos/a-white-bowl-filled-with-rice-and-meat-ysmeQt1dzcw"],
    aisle: ["A neighborhood store aisle", "https://unsplash.com/photos/a-grocery-store-aisle-filled-with-lots-of-food-PWwdsotPUok"],
    shelves: ["Shelves in a supermarket", "https://unsplash.com/photos/grocery-store-aisle-with-stocked-shelves-rWMIbqmOxrY"],
    grocery: ["Rice and dry goods in a grocery shop", "https://unsplash.com/photos/interior-of-a-well-stocked-grocery-store-with-aisles-of-goods-yKn3cfE_XXU"],
    noodles: ["Imported noodles on grocery shelves", "https://unsplash.com/photos/instant-noodle-packages-on-grocery-shelves-ZDPEItfYyP4"],
    market: ["Fresh fruit at a Seoul market stall", "https://unsplash.com/photos/fresh-fruit-and-vegetables-displayed-at-a-market-stall-oSRQi_an1kU"],
    prayer: ["A small prayer hall with book stands", "https://unsplash.com/photos/empty-prayer-hall-with-patterned-ceiling-and-carpet-lines-5ztvgeVTT1E"],
    mosque: ["Sunlight across a carpeted prayer space", "https://unsplash.com/photos/interior-of-a-mosque-with-patterned-carpet-and-lit-carpet-qqXen-4Hs3k"],
};

function placePhoto(place) {
    const figure = element("figure", "", "place-photo");
    const example = examplePhotos[place.example];
    function showExample() {
        if (!example) {
            figure.replaceChildren(element("span", "Photo unavailable", "busan-placeholder"));
            return;
        }
        const [description, source] = example;
        const image = guideImage("images/example-" + place.example + ".jpg",
            "Example only: " + description + ". This is not a photo of " + place.name + ".");
        image.onerror = () => image.replaceWith(element("span", "Photo unavailable", "busan-placeholder"));
        const caption = element("figcaption", "");
        const label = externalLink("Example photo", source);
        label.title = "Temporary illustration from Unsplash. View original photo.";
        caption.append(label);
        figure.replaceChildren(image, caption);
    }
    if (place.photo) {
        const image = guideImage(place.photo, place.name);
        image.onerror = showExample;
        figure.append(image);
    } else showExample();
    return figure;
}

function directoryGroups(query) {
    const groups = busanDirectory.filter(group =>
        [group.title, ...group.places.flatMap(p => [p.name, p.description, p.address])]
            .join(" ").toLowerCase().includes(query));
    document.getElementById("guide-heading").textContent = "Daily Life in Busan";
    statusText.textContent = groups.length ? "" : "No matching places. Try another search.";
    for (const group of groups) {
        const link = cardLink("daily", group.id, "busan-cover");
        const cover = guideImage(group.cover, "");
        link.append(cover, element("h3", group.title));
        guideGrid.appendChild(link);
    }
}

async function copyBusanAddress(button, address) {
    clearTimeout(button.feedbackTimer);
    try {
        await navigator.clipboard.writeText(address.textContent);
    } catch {
        const range = document.createRange();
        range.selectNodeContents(address);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
        let copied = false;
        try { copied = document.execCommand("copy"); } catch {}
        if (!copied) {
            button.textContent = "Copy selection";
            return;
        }
        selection.removeAllRanges();
    }
    button.textContent = "Copied!";
    button.feedbackTimer = setTimeout(() => button.textContent = "Copy address", 1800);
}

function openDirectory(group) {
    const grid = element("div", "", "busan-places");
    for (const place of group.places) {
        const card = element("article", "", "busan-place");
        const photo = placePhoto(place);
        const details = element("div", "", "busan-details");
        details.append(element("h2", place.name),
            element("p", place.description, place.address ? "" : "approximate"));
        card.append(photo, details);
        grid.append(card);
        if (!place.address) continue;
        const address = element("address", place.address);
        address.lang = "ko";
        details.append(address);
        if (place.source) details.append(externalLink("Source ↗", place.source));
        const actions = element("div", "", "busan-actions");
        const copy = element("button", "Copy address");
        copy.setAttribute("aria-live", "polite");
        copy.onclick = () => copyBusanAddress(copy, address);
        actions.append(copy);
        // Search the building address. Keep the floor in the copied text.
        const query = encodeURIComponent(place.address.split(",")[0]);
        for (const [name, base] of [["Naver Map", "https://map.naver.com/p/search/"],
            ["KakaoMap", "https://map.kakao.com/?q="]]) {
            const link = externalLink(name, base + query);
            if (name === "Naver Map") link.className = "place-map";
            link.setAttribute("aria-label", place.name + " · " + name);
            actions.append(link);
        }
        card.append(actions);
    }
    document.getElementById("guide-content").replaceChildren(element("h1", group.title), grid);
}
