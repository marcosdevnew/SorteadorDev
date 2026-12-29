
const ButtonRandom = document.getElementById('button');

function  RandomNumber() {
    const min =Math.ceil(document.getElementById('min').value);
    const max = Math.floor(document.getElementById('max').value);
    const resultado = Math.floor(Math.random() * (max - min + 1)) + min;
    const resultadoElemento = document.getElementById('resultado');
    resultadoElemento.textContent = resultado;

}
ButtonRandom.addEventListener('click', RandomNumber);