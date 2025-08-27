const url = "https://jsonplaceholder.typicode.com/posts";
const lista = document.getElementById("lista");

fetch(url)
    .then(response => {
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        return response.json();
    })
    .then(data => {
        console.log(data);
        for (let post of data) {
            let card = document.createElement("div");
            card.className = "card";
            card.innerHTML = `<p>ID: ${post.id}</p><p>Título: ${post.title}</p>`;
            lista.appendChild(card);
        }
    })
    .catch(err => {
        console.log(err);
        lista.innerHTML = `Error: ${err.message}`;
    });