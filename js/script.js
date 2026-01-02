class Libro {
  constructor(titulo, autor, estado) {
    this.titulo = titulo;
    this.autor = autor;
    this.estado = estado;
  }

  mostrarInfo() {
    return `📖 "${this.titulo}" - ${this.autor}`;
  }
}

const inventario = [];
const form = document.getElementById("formLibro");
const listaLibros = document.getElementById("listaLibros");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const titulo = document.getElementById("titulo").value;
  const autor = document.getElementById("autor").value;
  const estado = document.getElementById("estado").value;

  const nuevoLibro = new Libro(titulo, autor, estado);
  inventario.push(nuevoLibro);

  renderInventario();
  form.reset();
});

function renderInventario() {
  listaLibros.innerHTML = "";

  for (const libro of inventario) {
    const li = document.createElement("li");
    li.classList.add("libro");

    const estadoClase = libro.estado === "Disponible" ? "disponible" : "prestado";

    li.innerHTML = `
      ${libro.mostrarInfo()} <br>
      Estado: <span class="estado ${estadoClase}">${libro.estado}</span>
    `;

    listaLibros.appendChild(li);
  }
}