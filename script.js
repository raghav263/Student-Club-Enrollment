const clubs = ["Tech Club", "Arts Club", "Sports Club"];

const searchInput = document.getElementById("search");
const suggestionsBox = document.getElementById("suggestions");
const clubSelect = document.getElementById("clubSelect");

// Autocomplete Search
searchInput.addEventListener("input", function () {
    const value = this.value.toLowerCase();
    suggestionsBox.innerHTML = "";

    if (!value) return;

    const filtered = clubs.filter(club =>
        club.toLowerCase().includes(value)
    );

    filtered.forEach(club => {
        const div = document.createElement("div");
        div.classList.add("suggestion-item");
        div.innerText = club;

        div.addEventListener("click", function () {
            searchInput.value = club;
            clubSelect.value = club; // Auto update dropdown
            suggestionsBox.innerHTML = "";
        });

        suggestionsBox.appendChild(div);
    });
});

// Enrollment Form
document.getElementById("enrollForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let club = clubSelect.value;

    if (!club) {
        alert("Please select a club.");
        return;
    }

    let data = { name, email, club };

    localStorage.setItem("enrollment", JSON.stringify(data));

    document.getElementById("message").innerText =
        "Enrollment Successful! 🎉";

    this.reset();
});
