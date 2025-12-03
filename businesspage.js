const businessList = document.getElementById("businessList");

// Sample data: each business has multiple portfolio items (images or videos)
let businesses = [
    {
        id: 1,
        name: "Cafe Delight",
        type: "Cafe",
        category: "Food & Beverage",
        description: "Cozy place for coffee lovers.",
        portfolio: [
            { type: "image", src: "https://via.placeholder.com/300x200?text=Cafe+1" },
            { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
            { type: "image", src: "https://via.placeholder.com/300x200?text=Cafe+2" }
        ]
    },
    {
        id: 2,
        name: "Tech Solutions",
        type: "IT",
        category: "Services",
        description: "Innovative tech solutions for businesses.",
        portfolio: [
            { type: "video", src: "https://www.w3schools.com/html/mov_bbb.mp4" },
            { type: "image", src: "https://via.placeholder.com/300x200?text=Tech1" },
            { type: "image", src: "https://via.placeholder.com/300x200?text=Tech2" }
        ]
    },
    {
        id: 3,
        name: "FitLife Gym",
        type: "Gym",
        category: "Fitness",
        description: "Achieve your fitness goals with us.",
        portfolio: [
            { type: "image", src: "https://via.placeholder.com/300x200?text=Gym1" },
            { type: "image", src: "https://via.placeholder.com/300x200?text=Gym2" }
        ]
    }
];

// Function to display businesses
function displayBusinesses(list) {
    businessList.innerHTML = ""; // Clear existing

    list.forEach(business => {
        const div = document.createElement("div");
        div.className = "business-card";

        // Get latest portfolio item (last in array)
        let mediaHTML = "";
        if (business.portfolio && business.portfolio.length > 0) {
            const latest = business.portfolio[business.portfolio.length - 1];
            if (latest.type === "image") {
                mediaHTML = `<img src="${latest.src}" alt="${business.name}">`;
            } else if (latest.type === "video") {
                mediaHTML = `<video src="${latest.src}" controls></video>`;
            }
        }

        div.innerHTML = `
            ${mediaHTML}
            <h3>${business.name}</h3>
            <p>${business.type} - ${business.category}</p>
            <p>${business.description}</p>
        `;

        // Click to go to detail page
        div.addEventListener("click", () => {
            window.location.href = `business-detail.html?id=${business.id}`;
        });

        businessList.appendChild(div);
    });
}

// Initial render
displayBusinesses(businesses);

// Search functionality
const searchInput = document.getElementById("searchInput");
searchInput.addEventListener("input", function() {
    const term = this.value.toLowerCase();
    const filtered = businesses.filter(b =>
        b.name.toLowerCase().includes(term) ||
        b.type.toLowerCase().includes(term) ||
        b.category.toLowerCase().includes(term)
    );
    displayBusinesses(filtered);
});
