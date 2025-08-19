const lista = document.getElementById("lista");
const tarefaInput = document.getElementById("tarefaInput");
const adicionarBtn = document.getElementById("adicionarBtn");
const limparBtn = document.getElementById("limparBtn");
const salvarBtn = document.getElementById("salvarBtn");
const riscoSom = document.getElementById("risco-som");
const listasSalvas = document.getElementById("listasSalvas");

// Data no topo
document.getElementById("dataLista").textContent =
  new Date().toLocaleDateString("pt-BR", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });

// Corrige texto automaticamente (simples)
function corrigirTexto(texto) {
  let corrigido = texto.trim();
  if (corrigido.length > 0) {
    corrigido = corrigido[0].toUpperCase() + corrigido.slice(1);
  }
  return corrigido;
}

// Adicionar tarefa
adicionarBtn.addEventListener("click", () => {
  const texto = corrigirTexto(tarefaInput.value);
  if (texto === "") return;

  const div = document.createElement("div");
  div.classList.add("tarefa");
  div.textContent = `${lista.children.length + 1}. ${texto}`;

  const excluirBtn = document.createElement("button");
  excluirBtn.textContent = "X";
  excluirBtn.style.background = "transparent";
  excluirBtn.style.color = "#ff4d4d";
  excluirBtn.style.border = "none";
  excluirBtn.style.cursor = "pointer";
  excluirBtn.onclick = () => div.remove();

  div.appendChild(excluirBtn);

  div.addEventListener("click", () => {
    div.classList.toggle("completa");
    riscoSom.volume = 0.5;
    riscoSom.play();
  });

  lista.appendChild(div);
  tarefaInput.value = "";
});

// Limpar lista
limparBtn.addEventListener("click", () => {
  lista.innerHTML = "";
});

// Salvar lista
salvarBtn.addEventListener("click", () => {
  if (lista.children.length === 0) return;

  const data = new Date().toLocaleDateString("pt-BR");
  const li = document.createElement("li");
  li.textContent = `Lista de ${data} (${lista.children.length} tarefas)`;
  
  listasSalvas.appendChild(li);
  lista.innerHTML = "";
});

// Drag and drop para ordenar
new Sortable(lista, {
  animation: 150
});
