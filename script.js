const input = document.getElementById("produtoInput");
const lista = document.getElementById("listaProdutos");
const compradosEl = document.getElementById("comprados");
const restantesEl = document.getElementById("restantes");

function atualizarContagem() {
  const itens = lista.querySelectorAll("li");
  let comprados = 0;
  let restantes = 0;

  itens.forEach(item => {
    if (item.classList.contains("comprado")) {
      comprados++;
    } else {
      restantes++;
    }
  });

  compradosEl.textContent = comprados;
  restantesEl.textContent = restantes;
}

function adicionarProduto() {
  const nomeProduto = input.value.trim();

  if (nomeProduto === "") {
    alert("Digite o nome de um produto!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = nomeProduto;

  // Alternar entre comprado/não comprado
  li.addEventListener("click", () => {
    li.classList.toggle("comprado");
    atualizarContagem();
  });

  // Botão excluir
  const botaoExcluir = document.createElement("button");
  botaoExcluir.textContent = "❌";
  botaoExcluir.addEventListener("click", (e) => {
    e.stopPropagation();
    li.remove();
    atualizarContagem();
  });

  li.appendChild(botaoExcluir);
  lista.appendChild(li);

  input.value = "";
  atualizarContagem();
}

function limparLista() {
  lista.innerHTML = "";
  atualizarContagem();
}
