// Get business ID from URL
const urlParams = new URLSearchParams(window.location.search);
const bizId = parseInt(urlParams.get('id'));
let businesses = JSON.parse(localStorage.getItem("businesses") || "[]");
let biz = businesses.find(b => b.id === bizId);

// Display business profile
const bizProfile = document.getElementById("bizProfile");
bizProfile.innerHTML = `<h2>${biz.name}</h2><p>${biz.category}</p><p>${biz.description}</p>`;

// Display catalogue with comments
const catalogueDiv = document.getElementById("catalogue");

function renderCatalogue() {
    catalogueDiv.innerHTML = "";
    biz.catalogue.forEach((media, index) => {
        const div = document.createElement("div");
        div.className = "catalogue-item";

        if(media.type === "image") {
            const img = document.createElement("img");
            img.src = media.src;
            img.style.width = "100%";
            img.style.height = "100%";
            div.appendChild(img);
        } else if(media.type === "video") {
            const vid = document.createElement("video");
            vid.src = media.src;
            vid.controls = true;
            vid.style.width = "100%";
            vid.style.height = "100%";
            div.appendChild(vid);
        }

        // Comment section for each media
        const commentSection = document.createElement("div");
        commentSection.className = "comment-section";
        commentSection.innerHTML = `
            <input type="text" placeholder="Add a comment..." id="commentInput${index}">
            <button onclick="addMediaComment(${index})">Comment</button>
            <div id="comments${index}"></div>
        `;
        div.appendChild(commentSection);

        catalogueDiv.appendChild(div);

        // Render existing comments
        const commentsDiv = document.getElementById(`comments${index}`);
        if(media.comments) {
            media.comments.forEach(c => {
                const p = document.createElement("div");
                p.className = "comment-item";
                p.textContent = c;
                commentsDiv.appendChild(p);
            });
        }
    });
}
renderCatalogue();

// Add comment to media
function addMediaComment(index) {
    const input = document.getElementById(`commentInput${index}`);
    if(!input.value.trim()) return;
    if(!biz.catalogue[index].comments) biz.catalogue[index].comments = [];
    biz.catalogue[index].comments.push(input.value);
    input.value = "";
    saveAndRender();
}

// Quick messaging
const quickInput = document.getElementById("quickMessageInput");
const quickBtn = document.getElementById("sendQuickMessageBtn");
const quickFeed = document.getElementById("quickMessageFeed");

function renderMessages() {
    quickFeed.innerHTML = "";
    if(!biz.messages) biz.messages = [];
    biz.messages.forEach(m => {
        const div = document.createElement("div");
        div.className = "message-item";
        div.textContent = `${m.date}: ${m.text}`;
        quickFeed.appendChild(div);
    });
}
renderMessages();

quickBtn.addEventListener("click", () => {
    if(!quickInput.value.trim()) return;
    if(!biz.messages) biz.messages = [];
    biz.messages.push({text: quickInput.value, date: new Date().toLocaleTimeString()});
    quickInput.value = "";
    saveAndRender();
});

// Save business data to LocalStorage
function saveAndRender() {
    const index = businesses.findIndex(b => b.id === bizId);
    businesses[index] = biz;
    localStorage.setItem("businesses", JSON.stringify(businesses));
    renderCatalogue();
    renderMessages();
}
