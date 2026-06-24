const schemes = [
    {
        name: "PM Kisan",
        category: "Farmer",
        eligibility: "All eligible farmers",
        documents: "Aadhaar Card, Bank Passbook",
        minAge: 18
    },
    {
        name: "PM Awas Yojana",
        category: "Housing",
        eligibility: "Low-income families",
        documents: "Aadhaar Card, Income Certificate",
        minAge: 18
    },
    {
        name: "Sukanya Samriddhi Yojana",
        category: "Women",
        eligibility: "Girl child below 10 years",
        documents: "Birth Certificate, Aadhaar Card",
        minAge: 0,
        maxAge: 10
    },
    {
        name: "National Scholarship",
        category: "Student",
        eligibility: "Eligible students",
        documents: "Student ID, Income Certificate",
        minAge: 15,
        maxAge: 25
    },
    {
        name: "Old Age Pension",
        category: "Senior Citizen",
        eligibility: "Citizens above 60 years",
        documents: "Aadhaar Card, Age Proof",
        minAge: 60
    }
];

const container = document.getElementById("scheme-container");
const searchInput = document.getElementById("searchInput");

function displaySchemes(data) {
    container.innerHTML = "";

    data.forEach(scheme => {
        const card = document.createElement("div");

        card.classList.add("scheme-card");

        card.innerHTML = `
            <h3>${scheme.name}</h3>

            <p><strong>Category:</strong> ${scheme.category}</p>

            <p><strong>Eligibility:</strong> ${scheme.eligibility}</p>

            <button class="btn"
onclick="saveFavorite('${scheme.name}')">
❤️ Save
</button>

<button class="btn"
onclick="openDetails('${scheme.name}')">
View Details
</button>
        `;

        container.appendChild(card);
    });
}

displaySchemes(schemes);

searchInput.addEventListener("keyup", () => {

    const searchText = searchInput.value.toLowerCase();

    const filteredSchemes = schemes.filter(scheme =>
        scheme.name.toLowerCase().includes(searchText)
    );

    displaySchemes(filteredSchemes);
});

function filterCategory(category) {

    if (category === "All") {
        displaySchemes(schemes);
        return;
    }

    const filtered = schemes.filter(
        scheme => scheme.category === category
    );

    displaySchemes(filtered);
}


function openDetails(name) {

    localStorage.setItem("selectedScheme", name);

    window.location.href = "scheme-details.html";
}
function checkEligibility() {

    const age = parseInt(
        document.getElementById("ageInput").value
    );

    const category =
        document.getElementById("categoryInput").value;

    let eligibleSchemes = [];

    schemes.forEach(scheme => {

        if (scheme.category === category) {

            if (
                (scheme.minAge === undefined || age >= scheme.minAge) &&
                (scheme.maxAge === undefined || age <= scheme.maxAge)
            ) {
                eligibleSchemes.push(scheme.name);
            }
        }
    });

    document.getElementById("eligibilityResult").innerHTML =
        eligibleSchemes.length > 0
        ? `
        <div class="detail-box">
            <span class="detail-title">✅ Eligible Schemes</span><br><br>
            ${eligibleSchemes.join("<br>")}
        </div>
        `
        : `
        <div class="detail-box">
            ❌ No eligible schemes found
        </div>
        `;
}
function saveFavorite(name) {

    let favorites =
        JSON.parse(localStorage.getItem("favorites"))
        || [];

    if (!favorites.includes(name)) {

        favorites.push(name);

        localStorage.setItem(
            "favorites",
            JSON.stringify(favorites)
        );
    }

    displayFavorites();
}

function displayFavorites() {

    const favoriteContainer =
        document.getElementById("favoriteSchemes");

    let favorites =
        JSON.parse(localStorage.getItem("favorites"))
        || [];

    function removeFavorite(name) {

    let favorites =
        JSON.parse(localStorage.getItem("favorites"))
        || [];

    favorites = favorites.filter(
        item => item !== name
    );

    localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
    );

    displayFavorites();
}
    };


displayFavorites();