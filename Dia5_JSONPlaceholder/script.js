const url = "https://jsonplaceholder.typicode.com/users";
const lista = document.getElementById("lista");

// GET: Obtener usuarios
fetch(url)
    .then(response => {
        if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
        return response.json();
    })
    .then(data => {
        console.log(data); // Lista de usuarios
        for (let user of data) {
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `<p>ID: ${user.id}</p><p>Nombre: ${user.name}</p><p>Email: ${user.email}</p>`;
            lista.appendChild(card);
        }
    })
    .catch(err => {
        console.log(err);
        lista.innerHTML = `Error: ${err.message}`;
    });

// POST: Crear usuario
function crearUsuario() {
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nombre, email: email })
    })
        .then(response => response.json())
        .then(data => {
            console.log("Creado:", data);
            let card = document.createElement("div");
            card.classList.add("card");
            card.innerHTML = `<p>ID: ${data.id}</p><p>Nombre: ${data.name}</p><p>Email: ${data.email}</p>`;
            lista.appendChild(card);
        })
        .catch(err => console.log(err));
}

// PUT: Actualizar usuario (ID 1)
function actualizarUsuario() {
    const nombre = document.getElementById("nombreActualizar").value;
    fetch(`${url}/1`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: nombre })
    })
        .then(response => response.json())
        .then(data => {
            console.log("Actualizado:", data);
            lista.innerHTML = "";
            fetch(url).then(r => r.json()).then(d => {
                for (let user of d) {
                    let card = document.createElement("div");
                    card.classList.add("card");
                    card.innerHTML = `<p>ID: ${user.id}</p><p>Nombre: ${user.name}</p><p>Email: ${user.email}</p>`;
                    lista.appendChild(card);
                }
            });
        })
        .catch(err => console.log(err));
}

// DELETE: Eliminar usuario (ID 1)
function eliminarUsuario() {
    fetch(`${url}/1`, { method: "DELETE" })
        .then(response => {
            console.log("Eliminado:", response.status);
            lista.innerHTML = "";
            fetch(url).then(r => r.json()).then(d => {
                for (let user of d) {
                    let card = document.createElement("div");
                    card.classList.add("card");
                    card.innerHTML = `<p>ID: ${user.id}</p><p>Nombre: ${user.name}</p><p>Email: ${user.email}</p>`;
                    lista.appendChild(card);
                }
            });
        })
        .catch(err => console.log(err));
}