// Recupera os dados do LocalStrorage
const especialidade = localStorage.getItem('especialidadeFiltro') || 'Não informada';
const clinica = localStorage.getItem('clinicaFiltro') || 'Não informada';

// Preenche o resumo lateral
document.getElementById('resumo-especialidade').innerText = especialidade;
document.getElementById('resumo-clinica').innerText = clinica;

// Elemento da tela
const inputData = document.getElementById('data-consulta');
const gradeHorarios = document.getElementById('grade-horarios');
const avisoData = document.getElementById('aviso-data');
const botoesHorario = document.querySelectorAll('.btn-horario');
const btnFinalizar = document.getElementById('btn-finalizar');

let horarioSelecionado = null;

// Regra lógica: Não pode agendar no passado!
// Pega a data de hoje no formato YYYY-MM-DD
const hoje = new Date().toISOString().split('T')[0];
inputData.setAttribute('min', hoje);

// Lógica de Interação
// Quando o usuário escolhe uma data:
inputData.addEventListener('change', () => {
    if(inputData.value) {
        // Ativa a grade de horários
        gradeHorarios.classList.remove('desativado');
        avisoData.style.display = 'none'; // Esconde o aviso
    }
});

// Quando o usuário clica num horário:
botoesHorario.forEach(botao => {
    botao.addEventListener('click', () => {
        // Remove a seleção de todos os outros
        botoesHorario.forEach(b => b.classList.remove('selecionado'));
        
        // Pinta o botão clicado
        botao.classList.add('selecionado');
        
        // Salva o valor do horário e libera o botão final
        horarioSelecionado = botao.innerText;
        btnFinalizar.disabled = false;
    });
});

// Finalizar agendamento
btnFinalizar.addEventListener('click', () => {
    // Formatar a data para o padrão brasileiro (DD/MM/YYYY) para ficar bonito no alerta
    const dataFormata = inputData.value.split('-').reverse().join('/');

    // Alerta de Sucesso Simulando a gravação no banco de dados
    alert(`AGENDAMENTO CONFIRMADO!\n\nEspecialidade: ${especialidade}\nLocal: ${clinica}\nData: ${dataFormata}\nHorário: ${horarioSelecionado}\n\nUm e-mail de confirmação foi enviado para você.`);
    
    // Limpa a memória para o próximo agendamento
    localStorage.removeItem('especialidadeFiltro');
    localStorage.removeItem('clinicaFiltro');

    // Redireciona para o Painel principal
    window.location.href = 'painel.html';
});