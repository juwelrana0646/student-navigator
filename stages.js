// Each task has a short label and, when available, a guide or directory ID.
const topicTasks = {
    university: [
        ["Connect to campus Wi-Fi.", "university-wifi"],
        ["Calculate your semester GPA.", "gpa-calculator"]
    ],
    health: [
        ["Check your coverage and regional premiums.", "health-check"],
        ["Check your unpaid balance and pay what you owe.", "health-insurance"]
    ],
    visa: [
        ["Compare visa options for your plans.", "visa-journey"],
        ["Find your immigration office.", "busan-annex"],
        ["Report a change of address if you move.", "address-change"],
        ["Report and replace a lost ARC.", "arc-lost"]
    ],
    transport: [
        ["Check K-Pass eligibility and register your card.", "k-pass"],
        ["Book a taxi without registering a bank card.", "kakao-taxi"],
        ["Plan an intercity train or bus trip.", "intercity-travel"]
    ],
    apps: [
        ["Set up your mobile residence card.", "mobile-arc"],
        ["Book a ride with Kakao T.", "kakao-taxi"]
    ],
    housing: [
        ["Find affordable household essentials.", "shopping"],
        ["Locate an international grocery store.", "groceries"],
        ["Find a restaurant nearby.", "restaurants"],
        ["Locate a prayer space.", "prayer"]
    ],
    utilities: [
        ["Check which bills your rent covers."],
        ["Set up electricity bills in KakaoTalk.", "electricity-bill"],
        ["Register and check your gas bill.", "gas-bill"]
    ],
    work: [
        ["Check work permission with your university before accepting shifts."],
        ["Find nearby jobs on Alba Cheonguk.", "alba-cheonguk"],
        ["Filter jobs by schedule on Albamon.", "albamon"],
        ["Browse neighborhood jobs on Karrot.", "karrot"],
        ["Keep your contract and payslips."]
    ]
};

const stages = [
    {
        "id": "before-arriving",
        "title": "Before arriving",
        "description": "Plan your arrival, housing and first trip from the airport.",
        "alt": "A student with a suitcase looking out at a plane from the airport terminal",
        "tasks": [
            ["Confirm entry documents with your school or Korean consulate."],
            ["Confirm your arrival and move-in dates with your host."],
            ["Save your address in Korean."],
            ["Plan a taxi ride from the airport.", "kakao-taxi"]
        ],
        "guides": [
            "stay-check",
            "housing-proof",
            "arc-first",
            "kakao-taxi"
        ],
        "services": [
            {
                "label": "Korea Visa Portal",
                "guide": "stay-check",
                "host": "visa.go.kr"
            },
            {
                "label": "Study in Korea",
                "guide": "arc-first",
                "host": "studyinkorea.go.kr"
            }
        ],
        "source": "https://unsplash.com/photos/airplane-seen-through-an-airplane-window-XE9fo3gcjAE"
    },
    {
        "id": "first-weeks",
        "title": "Your first weeks",
        "description": "Get connected on campus and prepare for your residence card visit.",
        "alt": "A university building in Seoul surrounded by trees",
        "tasks": [
            ["Check your orientation schedule."],
            ["Connect to campus Wi-Fi.", "university-wifi"],
            ["Ask your school about group residence registration."],
            ["Find the immigration office for your address.", "busan-annex"],
            ["Check K-Pass eligibility for your commute.", "k-pass"]
        ],
        "guides": [
            "arc-first",
            "hikorea-book",
            "university-wifi",
            "busan-annex",
            "bank-bnk",
            "k-pass"
        ],
        "services": [
            {
                "label": "HiKorea",
                "guide": "hikorea-book",
                "host": "hikorea.go.kr"
            },
            {
                "label": "Busan immigration offices",
                "guide": "busan-annex",
                "host": "immigration.go.kr/immigration"
            }
        ],
        "source": "https://unsplash.com/photos/brown-brick-building-near-green-trees-during-daytime-5t_y5IuQsYo"
    },
    {
        "id": "settling-in",
        "title": "Settling in",
        "description": "Find your footing with banking, health insurance and household bills.",
        "alt": "A sunny lane between traditional Korean homes",
        "tasks": [
            ["Find your local service center and save its details.", "address-change"],
            ["Compare bank requirements before applying."],
            ["Check whether you can open an account online.", "bank-toss"],
            ["Check your health coverage and premiums.", "health-check"],
            ["Pay any outstanding health premium.", "health-insurance"],
            ["Check which bills your rent covers."],
            ["Set up electricity bills if needed.", "electricity-bill"],
            ["Check your gas bill if billed separately.", "gas-bill"]
        ],
        "guides": [
            "address-change",
            "community-center",
            "health-insurance",
            "bank-toss",
            "bank-woori",
            "bank-hana",
            "electricity-bill",
            "gas-bill"
        ],
        "services": [
            {
                "label": "National Health Insurance",
                "guide": "health-insurance"
            },
            {
                "label": "Government24 · address reporting",
                "guide": "address-change",
                "host": "gov.kr"
            }
        ],
        "source": "https://unsplash.com/photos/korean-traditional-houses-line-a-sunny-street-FqUiA9IZmSQ"
    },
    {
        "id": "studying-working",
        "title": "Studying & working",
        "description": "Track your GPA, explore jobs and check work permissions.",
        "alt": "Students reading at shared tables in a Korean library",
        "tasks": [
            ["Review your schedule and credits."],
            ["Check work permission with your university before accepting shifts."],
            ["Search for part-time jobs on Albamon.", "albamon"],
            ["Keep your contract and payslips together."],
            ["Check your reported income.", "tax-income"],
            ["Calculate your semester GPA.", "gpa-calculator"]
        ],
        "guides": [
            "gpa-calculator",
            "student-work",
            "alba-cheonguk",
            "albamon",
            "karrot",
            "tax-income",
            "extend-d2",
            "extend-d4"
        ],
        "services": [
            {
                "label": "Student work guidance",
                "guide": "student-work",
                "host": "studyinkorea.go.kr"
            },
            {
                "label": "Albamon",
                "guide": "albamon"
            }
        ],
        "source": "https://unsplash.com/photos/people-studying-at-tables-in-a-large-library-qSaloP67DCA"
    },
    {
        "id": "after-graduation",
        "title": "Life after graduation",
        "description": "Explore job searches, sponsored roles and your next steps in Korea.",
        "alt": "Modern office towers on a South Korean city street",
        "tasks": [
            ["Check when your current stay expires."],
            ["Compare job-search and work visa options.", "visa-journey"],
            ["Request your graduation documents and transcript."],
            ["Ask employers about duties and sponsorship before setting a start date."]
        ],
        "guides": [
            "visa-d10",
            "visa-e7",
            "visa-e7-types",
            "visa-f2",
            "stay-check",
            "tax-year"
        ],
        "services": [
            {
                "label": "Korea Visa Portal",
                "guide": "stay-check",
                "host": "visa.go.kr"
            },
            {
                "label": "E-7 occupations",
                "guide": "visa-e7",
                "host": "e7guide"
            }
        ],
        "source": "https://unsplash.com/photos/modern-skyscrapers-line-a-city-street-at-sunset-36Dt1XLyxtg"
    },
    {
        "id": "leaving-korea",
        "title": "Leaving Korea",
        "description": "Organize final bills, tax records and travel plans before you go.",
        "alt": "Busan Station at dusk",
        "tasks": [
            ["Contact immigration about departure requirements.", "busan-annex"],
            ["Save your university records."],
            ["Check and save your tax records.", "tax-income"],
            ["Arrange a move-out inspection and discuss your deposit."],
            ["Check your final electricity bill.", "electricity-bill"],
            ["Settle your final gas bill.", "gas-bill"]
        ],
        "guides": [
            "electricity-bill",
            "gas-bill",
            "tax-income",
            "tax-check",
            "tax-claim",
            "stay-check"
        ],
        "services": [
            {
                "label": "Hometax",
                "guide": "tax-check"
            },
            {
                "label": "HiKorea",
                "guide": "stay-check",
                "host": "hikorea.go.kr"
            }
        ],
        "source": "https://unsplash.com/photos/busan-station-at-dusk-with-city-lights-gOtxNMl7Vec"
    }
];
