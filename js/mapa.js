// Puxa os dados da tela anterior
const especialidade = localStorage.getItem('especialidadeFiltro') || 'Clínico Geral';
document.getElementById('filtro-especialidade').innerText = especialidade;

// Minha chave da API TomTom (Consumindo Map Display API da TomTom.)
const chaveTomTom = '6AwMrTA4mbWLn6ohJcVj02JI8gMf2Czr';

// Coordenadas centrais de Curitiba, Paraná [Longitude, Latitude]
const centroCuritiba = [-49.2733, -25.4284]; 

const mapa = tt.map({
    key: chaveTomTom,
    container: 'mapa-container',
    center: centroCuritiba,
    zoom: 13
});

// Força o mapa a preencher o espaço corretamente ao carregar
mapa.on('load', () => mapa.resize());

// Clínicas em Curitiba (Todos simulações no banco de dados)
const unidadesDisponiveis = [
    {
        id: 1,
        nome: 'Clínica Saúde+ Centro',
        endereco: 'Rua XV de Novembro, 1200 - Centro, Curitiba - PR',
        coordenadas: [-49.2650, -25.4280]
    },
    {
        id: 2,
        nome: 'Unidade Batel Premium',
        endereco: 'Av. do Batel, 1550 - Batel, Curitiba - PR',
        coordenadas: [-49.2885, -25.4420]
    },
    {
        id: 3,
        nome: 'Posto de Atendimento Água Verde',
        endereco: 'Av. República Argentina, 800 - Água Verde, Curitiba - PR',
        coordenadas: [-49.2910, -25.4530]
    }
];

// Lógica de fixação na tela das clínicas.
const listaClinicasDiv = document.getElementById('lista-clinicas');
const btnConfirmar = document.getElementById('btn-confirmar-local');
let clinicaSelecionada = null; 

listaClinicasDiv.innerHTML = '';

unidadesDisponiveis.forEach(clinica => {
    
    // Cria o HTML do cartão
    const divCartao = document.createElement('div');
    divCartao.className = 'cartao-clinica';
    divCartao.innerHTML = `
        <h4>${clinica.nome}</h4>
        <p>${clinica.endereco}</p>
        <span class="badge-disponibilidade">Vagas para ${especialidade}</span>
    `;

    // Evento de clique
    divCartao.addEventListener('click', () => {
        // Limpa todas as seleções anteriores
        document.querySelectorAll('.cartao-clinica').forEach(c => c.classList.remove('selecionado'));
        
        // Destaca a clínica clicada
        divCartao.classList.add('selecionado');
        
        // Move o mapa suavemente sem criar o pino
        mapa.flyTo({ center: clinica.coordenadas, zoom: 15 });

        // Libera o botão
        clinicaSelecionada = clinica;
        btnConfirmar.disabled = false;
    });

    listaClinicasDiv.appendChild(divCartao);
});

// Ação final de confirmar e ir para a última página de Data/Hora
btnConfirmar.addEventListener('click', () => {
    if(clinicaSelecionada) {
        // Salva o nome da clínica escolhida na memória do navegador
        localStorage.setItem('clinicaFiltro', clinicaSelecionada.nome);
        // Redireciona para a última tela
        window.location.href = 'data-hora.html'; 
    }
});