/*
  Pesquisa estrutural. Nesta entrega a busca não executa nenhuma
  consulta real: apenas impede o envio padrão e mantém a mensagem de
  estado no live region para leitores de tela.
*/
window.Hub = window.Hub || {};

Hub.initSearch = function initSearch() {
  const form = document.getElementById("search-form");
  const status = document.getElementById("search-status");

  if (!form) {
    return;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (status) {
      status.textContent = "Pesquisa ainda não disponível. Use o menu lateral para navegar.";
    }
  });
};
