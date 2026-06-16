const tamanhoSlider = document.getElementById("tamanho");
const valorTamanho = document.getElementById("valorTamanho");

tamanhoSlider.oninput = () => {
  valorTamanho.textContent = tamanhoSlider.value;
};

function gerarSenha() {
  const maiusculas = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const minusculas = "abcdefghijklmnopqrstuvwxyz";
  const numeros = "0123456789";
  const simbolos = "!@#$%^&*()_+[]{}<>?";

  let chars = "";

  if (document.getElementById("maiusculas").checked) chars += maiusculas;
  if (document.getElementById("minusculas").checked) chars += minusculas;
  if (document.getElementById("numeros").checked) chars += numeros;
  if (document.getElementById("simbolos").checked) chars += simbolos;

  let senha = "";

  for (let i = 0; i < tamanhoSlider.value; i++) {
    senha += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  document.getElementById("senha").value = senha;

  avaliarForca(senha);
}

function copiarSenha() {
  const senha = document.getElementById("senha");
  senha.select();
  document.execCommand("copy");
  alert("Senha copiada!");
}

function avaliarForca(senha) {
  let forca = 0;

  if (senha.length >= 12) forca++;
  if (/[A-Z]/.test(senha)) forca++;
  if (/[0-9]/.test(senha)) forca++;
  if (/[^A-Za-z0-9]/.test(senha)) forca++;

  const texto = document.getElementById("forca");

  if (forca <= 1) texto.textContent = "Força: Fraca";
  else if (forca === 2) texto.textContent = "Força: Média";
  else texto.textContent = "Força: Forte";
}