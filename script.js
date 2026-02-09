const eventList = document.getElementById("eventList");

function addEvent() {
    const title = document.getElementById("title").value.trim();
    const date  = document.getElementById("date").value;
    const category = document.getElementById("category").value;
    const description = document.getElementById("description").value.trim();

    if (!title || !date) {
        alert("Please enter both event title and date.");
        return;
    }

    if (eventList.classList.contains("empty")) {
        eventList.innerHTML = "";
        eventList.classList.remove("empty");
    }

    const eventDiv = document.createElement("div");
    eventDiv.className = "event-item";

    eventDiv.innerHTML = `
        <strong>${title}</strong><br>
        ${date} | ${category.charAt(0).toUpperCase() + category.slice(1)}<br>
        ${description ? `<small>${description}</small>` : ""}
    `;

    eventList.appendChild(eventDiv);

    // Clear form
    document.getElementById("title").value = "";
    document.getElementById("date").value = "";
    document.getElementById("description").value = "";
}

function clearEvents() {
    eventList.innerHTML = "No events yet. Add your first event!";
    eventList.classList.add("empty");
}

function addSample() {
    clearEvents();

    const samples = [
        { title: "Tech Conference 2026", date: "2026-03-15", category: "conference" },
        { title: "Frontend Workshop",     date: "2026-04-08", category: "workshop" },
        { title: "Game Night",            date: "2026-04-20", category: "gaming" }
    ];

    samples.forEach(s => {
        const div = document.createElement("div");
        div.className = "event-item";
        div.innerHTML = `
            <strong>${s.title}</strong><br>
            ${s.date} | ${s.category.charAt(0).toUpperCase() + s.category.slice(1)}
        `;
        eventList.appendChild(div);
    });

    eventList.classList.remove("empty");
}