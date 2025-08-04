
    function verificarPergunta1(botaoClicado, opcaoSelecionada){

    if(opcaoSelecionada == 'c1'){

        var respCerta =document.getElementById('c1');

        respCerta.style.backgroundColor = "green";

        document.getElementById('resp1').innerHTML=" ✅Parabéns você acertou!"

        } else{
            //as duas var e do style.backgroundcolor funções forem apagadas vai ser só a resposta correta//
            var respCerta = document.getElementById('c1');
        
            respCerta.style.backgroundColor = "green"
            //você vai clicar ate a resposta correta vai ficar verde e as outras vai fica em vermelho//

            botaoClicado.style.backgroundColor = "red"

            document.getElementById('resp1').innerHTML=" ❌Ops errou!"
    }
}

//atenção essa ultima função desse botão reset e para ( limpar todos os botões reset).

//função abaixo é criada para limpar todos os teste de uma fez //
function limparcampo() {
  // Limpa todas as respostas da pergunta//
  
  //Para essa função funcionar para todos os botões reset foi preciso colocar o id dentro dos [] que começa com 'resp'//
  //pega todos os elementos cujo atributo id começa com 'resp'//
  const respostas = document.querySelectorAll("[id^='resp']");//foi preciso fazer isso para funcionar //
  respostas.forEach(resp => {
    resp.textContent = "";
  });

  // Reseta estilos dos botões que são as cores//
  const botoes = document.querySelectorAll("button");
  botoes.forEach(botao => {
    botao.style.backgroundColor = "";
    botao.disabled = false;
    botao.classList.remove("selecionado");

  });
}



//pergunta 2 do quiz//

function verificarPergunta2(botaoClicado, opcaoSelecionada){

    if(opcaoSelecionada == 'b2'){

        var respCerta= document.getElementById('b2');

        respCerta.style.backgroundColor = "green";

        document.getElementById('resp2').innerHTML="✅ Parabéns você acertou!"

    }else{
        var respCerta =document.getElementById('b2');

        respCerta.style.backgroundColor = "green"

        botaoClicado.style.backgroundColor = "red"

        document.getElementById('resp2').innerHTML = "❌Ops errou!"
    }
}


//pergunta 3 do quiz cuja a resposta é a d//

function verificarPergunta3(botaoClicado, opcaoSelecionada){

    if(opcaoSelecionada == 'd3'){

        var respCerta= document.getElementById('d3');

        respCerta.style.backgroundColor = "green";

        document.getElementById('resp3').innerHTML="✅ Parabéns você acertou!"

    }else{
        var respCerta =document.getElementById('d3');

        respCerta.style.backgroundColor = "green"

        botaoClicado.style.backgroundColor = "red"

        document.getElementById('resp3').innerHTML = "❌Ops errou!"
    }
}//fim da pergunta 3//


//pergunta 4 do quiz cuja a resposta é letra A//

function verificarPergunta4(botaoClicado, opcaoSelecionada){

    if(opcaoSelecionada == 'a4'){

        var respCerta= document.getElementById('a4');

        respCerta.style.backgroundColor = "green";

        document.getElementById('resp4').innerHTML="✅ Parabéns você acertou!"

    }else{
        var respCerta =document.getElementById('a4');

        respCerta.style.backgroundColor = "green"

        botaoClicado.style.backgroundColor = "red"

        document.getElementById('resp4').innerHTML = "❌Ops errou!"
    }
}


// resposta e a letra C pergunta 5 //

function verificarPergunta5(botaoClicado, opcaoSelecionada){

    if(opcaoSelecionada == 'c5'){

        var respCerta= document.getElementById('c5');

        respCerta.style.backgroundColor = "green";

        document.getElementById('resp5').innerHTML="✅ Parabéns você acertou!"

    }else{
        
    
        botaoClicado.style.backgroundColor = "red" 

        document.getElementById('resp5').innerHTML = "❌Ops errou!"
        
    }
}

