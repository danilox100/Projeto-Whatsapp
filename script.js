function enviarMensagem() {
      let numero = document.getElementById("numero").value;
      let mensagem = encodeURIComponent(document.getElementById("mensagem").value);
      let url = "https://wa.me/5584981277439/?text=Ol%C3%A1/" + numero + "?text=" + mensagem;
      window.open(url, '_blank');
    }