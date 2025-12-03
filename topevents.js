// Mock "logged-in user" check
let isLoggedIn = false; // change to true to simulate logged-in user

const postBtn = document.getElementById("postEventBtn");
const formContainer = document.getElementById("eventFormContainer");
const eventForm = document.getElementById("eventForm");
const eventList = document.getElementById("eventList");

// Load existing events or initialize with demo events
let events = JSON.parse(localStorage.getItem("topEvents") || "[]");

if(events.length === 0){
    // Add demo events
    events = [
        {
            id: 1,
            name: "Music Festival 2025",
            date: "2025-12-20",
            details: "Join the biggest music festival with artists from around the world.",
            image: "https://images.unsplash.com/photo-1523906630133-f6934a1ab2c2?auto=format&fit=crop&w=800&q=60"
        },
        {
            id: 2,
            name: "Startup Meetup",
            date: "2025-11-25",
            details: "Network with entrepreneurs and investors at the local startup meetup.",
            image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=60"
        },
        {
            id: 3,
            name: "Art Exhibition",
            date: "2025-12-05",
            details: "Explore the latest art pieces from contemporary artists.",
            image: "https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=800&q=60"
        }
    ];
    localStorage.setItem("topEvents", JSON.stringify(events));
}

// Function to display events
function renderEvents(){
    eventList.innerHTML = "";
    if(events.length === 0){
        eventList.innerHTML = "<p style='text-align:center;'>No events posted yet.</p>";
        return;
    }

    events.slice().reverse().forEach(event => {
        const div = document.createElement("div");
        div.className = "event-card";
        div.innerHTML = `
            <img src="${event.image}" alt="${event.name}">
            <h3>${event.name}</h3>
            <p><strong>Date:</strong> ${event.date}</p>
            <p>${event.details}</p>
        `;
        eventList.appendChild(div);
    });
}

// Initial render
renderEvents();

// Show form only for logged-in users
postBtn.addEventListener("click", () => {
    if(!isLoggedIn){
        alert("You must create an account to post events!");
        window.location.href = "signup.html"; // redirect to signup page
    } else {
        formContainer.style.display = formContainer.style.display === "none" ? "block" : "none";
    }
});

// Handle event submission
eventForm.addEventListener("submit", function(e){
    e.preventDefault();

    const name = document.getElementById("eventName").value.trim();
    const date = document.getElementById("eventDate").value;
    const details = document.getElementById("eventDetails").value.trim();
    const imageFile = document.getElementById("eventImage").files[0];

    if(!imageFile) return alert("Please select an image");

    const reader = new FileReader();
    reader.onload = function(){
        const newEvent = {
            id: Date.now(),
            name,
            date,
            details,
            image: reader.result
        };

        events.push(newEvent);
        localStorage.setItem("topEvents", JSON.stringify(events));

        alert("Event posted successfully!");
        eventForm.reset();
        formContainer.style.display = "none";
        renderEvents();
    }
    reader.readAsDataURL(imageFile);
});
