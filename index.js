const nome = document.getElementById('nome');
const peso = document.getElementById('peso');
const altura = document.getElementById('altura');
const calcular = document.getElementById('calcular');
const resultado = document.getElementById('resultado');

calcular.addEventListener('click', function(e) {
    e.preventDefault(); 
    if (nome.value !== '' && peso.value !== '' && altura.value !== '') {
        const imc = (peso.value / (altura.value * altura.value)).toFixed(2);    
        let classificacao = '';

        if (imc < 18.5) {   
            classificacao = 'Abaixo do peso';
        }
        else if (imc < 25) {
            classificacao = 'Peso normal';
        }       
        else if (imc < 30) {
            classificacao = 'Sobrepeso';
        }
        else if (imc < 35) {
            classificacao = 'Obesidade grau 1';
        }
        else if (imc < 40) {
            classificacao = 'Obesidade grau 2';
        }
        else {
            classificacao = 'Obesidade grau 3';
        }
        

        resultado.textContent = `${nome.value}, seu IMC é ${imc} (${classificacao}).`;
    }
    else {
        resultado.textContent = 'Preencha todos os campos!';
    }
});
