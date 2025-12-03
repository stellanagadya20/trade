// Sample talent data
let talents = JSON.parse(localStorage.getItem("talents") || "[]");

// Sample talents if localStorage empty
if(talents.length === 0){
    talents = [
        {id:1, name:"John Doe", skill:"Singer", category:"Music", description:"Professional singer with experience.", portfolio:[{type:"image", src:"https://via.placeholder.com/300x200"}]},
        {id:2, name:"Jane Smith", skill:"Dancer", category:"Dance", description:"Expert in contemporary dance.", portfolio:[{type:"video", src:"https://www.w3schools.com/html/mov_bbb.mp4"}]},
        {id:3, name:"Alex Brown", skill:"Painter", category:"Art", description:"Creative painter specializing in modern art.", portfolio:[{type:"image", src:"https://via.placeholder.com/300x200"}]}
    ];
    localStorage.setItem("talents", JSON.stringify(talents));
}

const talentList = document.getElementById("talentList");

function displayTalents(list){
    talentList.innerHTML = "";
    list.forEach(talent => {
        const div = document.createElement("div");
        div.className = "talent-card";

        // Latest media
        let mediaHTML = "";
        if(talent.portfolio && talent.portfolio.length > 0){
            const latest = talent.portfolio[talent.portfolio.length - 1];
            if(latest.type === "image"){
                mediaHTML = `<img src="${latest.src}" alt="${talent.name}">`;
            } else if(latest.type === "video"){
                mediaHTML = `<video src="${latest.src}" controls></video>`;
            }
        }

        div.innerHTML = `
            ${mediaHTML}
            <h3>${talent.name}</h3>
            <p>${talent.skill} - ${talent.category}</p>
            <p>${talent.description}</p>
        `;

        div.addEventListener("click", () => {
            window.location.href = `talent-detail.html?id=${talent.id}`;
        });

        talentList.appendChild(div);
    });
}

// Initial render
displayTalents(talents);

// Search
document.getElementById("searchInput").addEventListener("input", function(){
    const term = this.value.toLowerCase();
    const filtered = talents.filter(t => 
        t.name.toLowerCase().includes(term) || 
        t.skill.toLowerCase().includes(term) || 
        t.category.toLowerCase().includes(term)
    );
    displayTalents(filtered);
});
