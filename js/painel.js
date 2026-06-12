// Busca o paciente salvo no "banco de dados" do navegador (localStorage)
const dadosSalvos = localStorage.getItem('pacienteSalvo');

// Se o 'dadosSalvos' estiver vazio (null), significa que alguém tentou acessar o painel.html direto pela URL sem fazer login


if (!dadosSalvos) {
    alert('Acesso negado. Você precisa fazer login primeiro!');
    // Redireciona o "se acessou sem conta" de volta para a tela de login
    window.location.href = 'login.html';
    
    
} else {

    // Se tem dados, transforma o texto JSON de volta em um Objeto JavaScript
    const paciente = JSON.parse(dadosSalvos);

    // Captura o elemento do cabeçalho onde está escrito "Olá, Paciente"
    const saudacaoHeader = document.getElementById('nome-usuario-header');

    
    //Pega somente o primeiro nome caso o usuário tenha digitado o nome completo
    const primeiroNome = paciente.nome.split(' ')[0];


    // Atualiza o HTML da tela com o nome real da pessoa
    saudacaoHeader.innerText = `Olá, ${primeiroNome}`;
}

//  Lógica do botão "SAIR"
const btnSair = document.getElementById('btn-sair');

btnSair.addEventListener('click', function() {
    // O 'confirm' abre uma caixinha nativa do navegador perguntando Sim ou Não
    const querSair = confirm('Deseja realmente sair da sua conta?');
    
    if (querSair) {
        // Manda o usuário de volta para a tela inicial
        window.location.href = 'index.html';
    }
});

// Lógica botão  "AGENDAR NOVA CONSULTA"
const btnNovoAgendamento = document.getElementById('btn-novo-agendamento');

if (btnNovoAgendamento) {
    btnNovoAgendamento.addEventListener('click', function() {
        // Redireciona o usuário para a tela do agendamento
        window.location.href = 'agendamento.html';
    });
}


