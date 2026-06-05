const btnIrCadastro = document.getElementById('btn-ir-cadastro');
const btnIrLogin = document.getElementById('btn-ir-login');

const boxLogin = document.getElementById('box-login');
const boxCadastro = document.getElementById('box-cadastro');

//Eventos de clique

//Quando clica em cadastre-se
btnIrCadastro.addEventListener('click', function () {

    boxLogin.style.display = 'none';
    boxCadastro.style.display = 'block';
});

//Quando clica em faça login

btnIrLogin.addEventListener('click', function () {

    boxCadastro.style.display = 'none';
    boxLogin.style.display = 'block';
});

//Logica de cadastro (salvar dados)

const formCadastro = document.getElementById('cadastroForm');

//(quando o usuário clica no botão "Criar Conta")
formCadastro.addEventListener('submit', function (evento) {
    evento.preventDefault();


    //Captura os valores digitados
    //(cad- Cadastro)
    const nomeInput = document.getElementById('cad-nome').value;
    const emailInput = document.getElementById('cad-email').value;
    const senhaInput = document.getElementById('cad-senha').value;


    // Cria o objeto do paciente
    const novoPaciente = {
        nome: nomeInput,
        email: emailInput,
        senha: senhaInput
    };


    // SALVA NO LOCALSTORAGE
    // (O LocalStorage só aceita textos. O JSON.stringify transforma o nosso objeto JavaScript em uma string (texto).)
    localStorage.setItem('pacienteSalvo', JSON.stringify(novoPaciente));

    alert('Cadastro realizado com sucesso! Faça login para entrar.');

    formCadastro.reset();

    // Volta para a tela de login
    boxCadastro.style.display = 'none';
    boxLogin.style.display = 'block';
});


// 4. Lógica de login (Validando o acesso)
const formLogin = document.getElementById('loginForm');

formLogin.addEventListener('submit', function (evento) {
    // Previne o recarregamento da página
    evento.preventDefault();

    // Captura o que o usuáriou digitou
    const emailDigitado = document.getElementById('login-email').value;
    const senhaDigitada = document.getElementById('login-senha').value;

    // Busca os dados salvos no navegador
    const dadosSalvos = localStorage.getItem('pacienteSalvo');

    // Verifica se o usuário possui cadastro
    if (dadosSalvos) {
        // Se existe, os dados voltam como texto (string). 
        // O JSON.parse transforma esse texto de volta em um Objeto JavaScript.
        const paciente = JSON.parse(dadosSalvos);

        if (paciente.email === emailDigitado && paciente.senha === senhaDigitada) {

            // Sucesso!
            alert(`Bem-vindo(a), ${paciente.nome}! Vamos agendar sua consulta.`);

            // Redireciona o usuário para a página do mapa
            window.location.href = 'painel.html';

        } else {
            // Se o e-mail ou a senha estiverem errados
            alert('E-mail ou senha incorretos. Tente novamente.');
        }
    } else {
        // Se o localStorage retornar vazio (null), significa que ninguém se cadastrou ainda
        alert('Nenhum cadastro encontrado. Por favor, cadastre-se primeiro.');
    }
});