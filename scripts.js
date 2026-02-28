const pesoInput = document.getElementById('peso');
const alturaInput = document.getElementById('altura');
const imcResultadoInput = document.getElementById('imcResultado');
const imcSpan = document.getElementById('imcSpan');
const calcularIMC = () => {
    const peso = Number(pesoInput.value);
    const altura = Number(alturaInput.value);
    const imc = peso / (altura * altura);
    imcResultadoInput.value = imc.toFixed(2);
    if (imc < 18.5) {
        imcSpan.textContent = 'Abaixo do peso';
    } else if (imc >= 18.5 && imc < 25) {
        imcSpan.textContent = 'Peso normal';
    } else if (imc >= 25 && imc < 30) {
        imcSpan.textContent = 'Sobrepeso';
    } else if (imc >= 30 && imc < 35) {
        imcSpan.textContent = 'Obesidade grau 1';
    } else if (imc >= 35 && imc < 40) {
        imcSpan.textContent = 'Obesidade grau 2';
    } else {
        imcSpan.textContent = 'Obesidade grau 3';
    }
}