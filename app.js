const botonNumeros = document.getElementsByName('data-number');
const botonOpera = document.getElementsByName('data-operator');
const botonIgual = document.getElementsByName('data-igual')[0];
const botonDelete = document.getElementsByName('data-delete')[0];
const botonBorrarUno = document.getElementsByName('data-deleteone')[0];
const historial = document.getElementById('historial');


let result = document.getElementById('result');
let opeActual = '';
let opeAnterior = '';
let Operacion = undefined;




botonNumeros.forEach(function(boton){
    boton.addEventListener('click', function(){
        agregarNumero(boton.innerText);
    });
});


botonOpera.forEach(function(boton){
    boton.addEventListener('click', function(){
        selectOperacion(boton.innerText);
    });
});


botonIgual.addEventListener('click', function(){
    calcular();
    actualizarDisplay();
});


botonDelete.addEventListener('click', function(){
    clear();
});


botonBorrarUno.addEventListener('click', function(){
    borrarUno();
    actualizarDisplay();
});






function selectOperacion(op){
   
   if(op === '√' || op === 'log'){
    opeAnterior = '';
    Operacion = op;
    calcular();
    actualizarDisplay();
    return;
}


    if(opeActual === '') return;


    if(opeAnterior !== ''){
        calcular();
    }


    Operacion = op.toString();
    opeAnterior = opeActual;
    opeActual = '';
    actualizarDisplay();
}


function calcular(){
    let calculo;
    const anterior = parseFloat(opeAnterior);
    const actual = parseFloat(opeActual);


   
    if(Operacion === '√'){
        if(isNaN(actual)) return;
        if(actual < 0){
            alert("No se puede raíz de número negativo");
            return;
        }
        calculo = Math.sqrt(actual);
        historial.innerHTML += "√ " + actual + " = " + calculo + "<br>";
    }
    else if(Operacion === 'log'){
        if(isNaN(actual)) return;
        calculo = Math.log10(actual);
        historial.innerHTML += "log " + actual + " = " + calculo + "<br>";
    }
    else {
       
        if(isNaN(anterior) || isNaN(actual)) return;


        switch(Operacion){
            case '+':
                calculo = anterior + actual;
                break;
            case '-':
                calculo = anterior - actual;
                break;
            case '*':
                calculo = anterior * actual;
                break;
            case '/':
                if(actual === 0){
                    alert("No se puede dividir por cero");
                    return;
                }
                calculo = anterior / actual;
                break;
            case '%':
                calculo = anterior % actual;
                break;
            case '^':
                calculo = Math.pow(anterior, actual);
                break;
            default:
                return;
        }


        historial.innerHTML += anterior + " " + Operacion + " " + actual + " = " + calculo + "<br>";
    }


    opeActual = calculo.toString();
    Operacion = undefined;
    opeAnterior = '';
}


function agregarNumero(num){
    opeActual = opeActual.toString() + num.toString();
    actualizarDisplay();
}


function clear(){
    opeActual = '';
    opeAnterior = '';
    Operacion = undefined;
    actualizarDisplay();
}


function actualizarDisplay(){
    if(Operacion != null && opeAnterior !== ''){
        result.value = opeAnterior + " " + Operacion + " " + opeActual;
    } else {
        result.value = opeActual;
    }
}


function borrarUno(){
    opeActual = opeActual.toString().slice(0, -1);
}




clear();