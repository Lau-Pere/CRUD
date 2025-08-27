const url = "https://reqres.in/api/users";
const lista = document.getElementById("lista");
const formulario = document.getElementById("formulario");

// Headers
const headers = {
    "Content-Type": "application/json",
    "x-api-key": "reqres-free-v1"
};

// GET: Obtener usuarios
function verTodos() {
    fetch(url, { headers })
        .then(response => {
            if (!response.ok) throw new Error(`Error HTTP: ${response.status}`);
            return response.json();
        })
        .then(data => {
            lista.innerHTML = "";
            for (let user of data.data) {
                let card = document.createElement("div");
                card.classList.add("card", "active");
                card.innerHTML = `<p>ID: ${user.id}</p><p>Nombre: ${user.first_name} ${user.last_name}</p><p>Email: ${user.email}</p><img src="${user.avatar}" alt="Avatar">`;
                lista.appendChild(card);
            }
        })
        .catch(err => {
            console.log(err);
            lista.innerHTML = `Error: ${err.message}`;
        });
}

// POST: Crear usuario
formulario.addEventListener("submit", function(event) {
    event.preventDefault();
    const nombre = document.getElementById("nuevonombre").value;
    const apellido = document.getElementById("nuevoapellido").value;
    const email = document.getElementById("nuevoemail").value;
    fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify({ first_name: nombre, last_name: apellido, email })
    })
        .then(response => response.json())
        .then(data => {
            console.log("Creado:", data);
            let card = document.createElement("div");
            card.classList.add("card", "active");
            card.innerHTML = `<p>ID: ${data.id}</p><p>Nombre: ${data.first_name} ${data.last_name}</p><p>Email: ${data.email}</p>`;
            lista.appendChild(card);
            formulario.reset();
        })
        .catch(err => console.log(err));
});

// PUT: Actualizar usuario (ID 1)
function actualizarUsuario() {
    const nombre = document.getElementById("nombreActualizar").value;
    fetch(`${url}/1`, {
        method: "PUT",
        headers,
        body: JSON.stringify({ first_name: nombre })
    })
        .then(response => response.json())
        .then(data => {
            console.log("Actualizado:", data);
            verTodos();
        })
        .catch(err => console.log(err));
}

// DELETE: Eliminar usuario (ID 1)
function eliminarUsuario() {
    fetch(`${url}/1`, { method: "DELETE", headers })
        .then(response => {
            console.log("Eliminado:", response.status);
            verTodos();
        })
        .catch(err => console.log(err));
}

// Cargar usuarios al inicio
verTodos();