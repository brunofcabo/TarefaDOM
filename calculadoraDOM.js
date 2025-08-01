let notas=[];
function adicionarNota(){
    let notaRecebida = document.getElementById("notaInput").value.trim();

    if (notaRecebida == ""){
        alert("Por favor, insira uma nota");
        return;
    }

    notaRecebida = notaRecebida.replace(",", ".");
    let nota = parseFloat(notaRecebida);

    if (nota < 0 || nota > 10 || isNaN(nota)){
        alert("A nota digitada é inválda, por favor, insira uma nota válida")
        return;
    }
    
    notas.push(nota);
    mostrarLista();
    document.getElementById("notaInput").value = "";
}

function mostrarLista() {
    let listaNotas = document.getElementById("listaNotas");
    let texto = "";
    for (let i = 0; i < notas.length; i++) {
        texto += `Nota ${i+1} foi ${notas[i]}\n`;
    }
    listaNotas.value = texto;
}

function calcularMedia() {
    let soma = 0;
    for (let i = 0; i < notas.length; i++) {
        soma += notas[i];
    }

    let media = soma / notas.length;

    let resultado = document.getElementById("resultado");
    resultado.textContent = `A média é: ${media.toFixed(2)}`;
}


