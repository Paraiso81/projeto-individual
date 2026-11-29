function verSenha(idInput, idBtnVer, idBtnOcultar) {
  let iptSenha = document.getElementById(idInput);
  let btnVer = document.getElementById(idBtnVer);
  let btnOcultar = document.getElementById(idBtnOcultar);

  iptSenha.type = "text";
  btnVer.style.display = "none";
  btnOcultar.style.display = "block";
}

function ocultarSenha(idInput, idBtnVer, idBtnOcultar) {
  let iptSenha = document.getElementById(idInput);
  let btnVer = document.getElementById(idBtnVer);
  let btnOcultar = document.getElementById(idBtnOcultar);

  iptSenha.type = "password";
  btnOcultar.style.display = "none";
  btnVer.style.display = "block";
}
