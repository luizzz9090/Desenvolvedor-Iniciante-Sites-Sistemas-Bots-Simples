document.addEventListener("DOMContentLoaded", function () {

  // ===== FORMULÁRIO WHATSAPP =====
  const form = document.getElementById("formContato");

  if (!form) {
    console.error("Formulário não encontrado!");
    return;
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const servico = document.getElementById("servico").value.trim();
    const mensagem = document.getElementById("mensagem").value.trim();

    if (nome === "" || servico === "") {
      alert("Preencha os campos obrigatórios.");
      return;
    }

    const texto =
      "Olá, me chamo " + nome +
      ". Tenho interesse em um serviço de programação: " +
      servico +
      ". " + mensagem;

    const telefone = "5519999649043"; // número do responsável
    const url = "https://wa.me/" + telefone + "?text=" + encodeURIComponent(texto);

    window.open(url, "_blank");
  });

});