const cartoesEspecialidade = document.querySelectorAll('.cartao-opcao');
const btnProximo = document.getElementById('btn-proximo');

// Variável para guardar a escolha do usuário na memória temporária do script
let especialidadeEscolhida = '';

// O 'forEach' (para cada) vai passar por cada um dos cartões da nossa lista...
cartoesEspecialidade.forEach(function(cartao) {

    cartao.addEventListener('click', function() {
        
        // Passo A: Limpar seleções anteriores
        // Antes de pintar o cartão clicado, nós passamos em todos apagando a classe 'selecionado'
        // Isso garante que apenas um fique azul por vez.
        cartoesEspecialidade.forEach(c => c.classList.remove('selecionado'));

        // Passo B: Destacar o cartão clicado
        // O 'this' representa exatamente o cartão que recebeu o clique neste momento.
        this.classList.add('selecionado');

        // Passo C: Salvar qual foi a escolha
        // O 'dataset' acessa aquele 'data-especialidade' que colocamos lá no HTML e extrai o nome.
        especialidadeEscolhida = this.dataset.especialidade;

        // Passo D: Liberar o botão de avançar
        // Tira o atributo 'disabled', permitindo que o usuário clique para ir para a próxima tela.
        btnProximo.disabled = false;
    });
});

// Lógica botão próximo passo
btnProximo.addEventListener('click', function() {
    // Só por segurança, checamos se realmente algo foi escolhido
    if (especialidadeEscolhida !== '') {
        
        // Salvamos a especialidade no banco do navegador (localStorage)
        // Assim, a próxima página (o mapa) vai saber exatamente o que o paciente quer agendar.
        localStorage.setItem('especialidadeFiltro', especialidadeEscolhida);

        // Redirecionamos para a tela do mapa!
        window.location.href = 'mapa.html';
    }
});