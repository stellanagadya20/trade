/* --- BUSINESS INFO --- */
document.getElementById("businessInfoForm").addEventListener("submit", function(e){
    e.preventDefault();
    const businessData = {
        name: document.getElementById("bizName").value,
        category: document.getElementById("bizCategory").value,
        description: document.getElementById("bizDescription").value
    };
    localStorage.setItem("business-info", JSON.stringify(businessData));
    alert("Business Info Saved!");
});

/* --- CATALOGUE --- */
const uploadBtn = document.getElementById("uploadBtn");
uploadBtn.addEventListener("click", function() {
    const files = document.getElementById("fileInput").files;
    if (!files.length) return alert("Select files to upload!");

    let catalogue = JSON.parse(localStorage.getItem("business-catalogue") || "[]");

    Array.from(files).forEach(file => {
        const reader = new FileReader();
        reader.onload = function(e){
            catalogue.push({type: file.type.startsWith("image") ? "image" : "video", src: e.target.result});
            localStorage.setItem("business-catalogue", JSON.stringify(catalogue));
            displayCatalogue();
        }
        reader.readAsDataURL(file);
    });
});

function displayCatalogue() {
    const catalogue = JSON.parse(localStorage.getItem("business-catalogue") || "[]");
    const container = document.getElementById("cataloguePreview");
    container.innerHTML = "";
    catalogue.forEach(media => {
        if (media.type === "image") {
            const img = document.createElement("img");
            img.src = media.src;
            img.className = "catalogue-item";
            container.appendChild(img);
        } else if (media.type === "video") {
            const video = document.createElement("video");
            video.src = media.src;
            video.controls = true;
            video.className = "catalogue-item";
            container.appendChild(video);
        }
    });
}
displayCatalogue();

/* --- STATUS UPDATE --- */
const statusBtn = document.getElementById("statusBtn");
statusBtn.addEventListener("click", function() {
    const text = document.getElementById("statusInput").value;
    if(!text.trim()) return alert("Type a status!");
    let statuses = JSON.parse(localStorage.getItem("business-statuses") || "[]");
    statuses.unshift({text: text, date: new Date().toLocaleString()});
    localStorage.setItem("business-statuses", JSON.stringify(statuses));
    document.getElementById("statusInput").value = "";
    displayStatuses();
});

function displayStatuses() {
    const statuses = JSON.parse(localStorage.getItem("business-statuses") || "[]");
    const container = document.getElementById("statusFeed");
    container.innerHTML = "";
    statuses.forEach(s => {
        const div = document.createElement("div");
        div.className = "status-item";
        div.innerHTML = `<p>${s.text}</p><small>${s.date}</small>`;
        container.appendChild(div);
    });
}
displayStatuses();
