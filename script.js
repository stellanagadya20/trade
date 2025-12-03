function search() {
    let query = document.getElementById("searchBar").value;
    if (query.trim() === "") {
        alert("Please enter a search term.");
    } else {
        alert("Searching for: " + query);
    }
}
