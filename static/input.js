// Variável de estado global para controlar a tela
let currentScreen = 1; // 1: Input, 2: Loading, 3: Destination, 4: Earth
const TOI_700_CODE = "TOI-700"; // Código de sucesso, conforme seu documento
let isKnownPlanet = false; // Flag para saber se é um planeta da lista
let selectedKnownPlanetId = null; // ID do planeta selecionado na tabela

// Estrutura de dados para objetos celestes conhecidos (AGORA COM PROBABILIDADES)
const KNOWN_PLANETS = [
    { id: 'TOI-700', name: 'TOI-700 d', distance: 101.5, radius: 1.05, temp: 268, transitDepth: 0.0003, insolation: 0.86, habitability: 'High', p_svm: 0.95, p_xgb: 0.88, p_rf: 0.92, is_planet: true, image: 'url_placeholder_toi700' },
    { id: 'TRAPPIST-1', name: 'TRAPPIST-1 e', distance: 39.5, radius: 0.92, temp: 251, transitDepth: 0.0005, insolation: 0.66, habitability: 'Potencially Good', p_svm: 0.82, p_xgb: 0.95, p_rf: 0.89, is_planet: true, image: 'url_placeholder_trappist1' },
    { id: 'KEPLER-186', name: 'Kepler-186 f', distance: 500, radius: 1.11, temp: 228, transitDepth: 0.0002, insolation: 0.41, habitability: 'Potencially Good', p_svm: 0.70, p_xgb: 0.75, p_rf: 0.80, is_planet: true, image: 'url_placeholder_kepler186' },
    { id: 'TESS-FP1', name: 'TESS-FP 1', distance: 50, radius: 3.5, temp: 500, transitDepth: 0.0001, insolation: 2.0, habitability: 'Low', p_svm: 0.10, p_xgb: 0.25, p_rf: 0.05, is_planet: false, image: 'url_placeholder_false_positive' }
];

// Ao recomeçar, limpa dados e reseta a tela de input para a aba inicial
localStorage.removeItem('targetCode');
localStorage.removeItem('planetData');
isKnownPlanet = false;
selectedKnownPlanetId = null;
showInputTab('known-planet-tab');

function createStarField() {
    const starField = document.getElementById('star-field');
    const numStars = 100;
    for (let i = 0; i < numStars; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.width = star.style.height = `${Math.random() * 2}px`;
        star.style.top = `${Math.random() * 100}%`;
        star.style.left = `${Math.random() * 100}%`;
        star.style.opacity = Math.random();
        star.style.animationDuration = `${2 + Math.random() * 5}s`;
        starField.appendChild(star);
    }
}


// Função para exibir as informações detalhadas do planeta selecionado
function displayKnownPlanetInfo(planetId) {
    const planet = KNOWN_PLANETS.find(p => p.id === planetId);
    const infoDiv = document.getElementById('known-planet-info');

    // Helper para obter 'SIM' ou 'NÃO' e a classe CSS
    const getModelPrediction = (probability) => {
        const isExoplanet = probability >= 0.5;
        const text = isExoplanet ? 'YES' : 'NO';
        const className = isExoplanet ? 'result-yes' : 'result-no';
        return `<p class="text-lg font-mono font-bold ${className}">${text}</p>`;
    };

    if (planet) {
        selectedKnownPlanetId = planetId; // Atualiza o ID selecionado
        
        infoDiv.innerHTML = `
            <div class="text-left p-4 mt-4 bg-indigo-900/50 rounded-xl">
                <div class="text-xl font-bold mb-3 text-indigo-300">${planet.name}</div>
                
                <h4 class="text-sm font-semibold text-indigo-400 mb-2">Prediction from AI models:</h4>
                <div class="grid grid-cols-3 gap-4 text-center mb-4">
                    
                    <!-- SVM -->
                    <div>
                        <div class="tooltip inline-flex items-center justify-center cursor-pointer">
                            <p class="text-sm text-gray-400">SVM</p>
                            <span class="info-icon">i</span>
                        </div>
                        ${getModelPrediction(planet.p_svm)}
                    </div>

                    <!-- XGB -->
                    <div>
                        <div class="tooltip inline-flex items-center justify-center cursor-pointer">
                            <p class="text-sm text-gray-400">XGB</p>
                            <span class="info-icon">i</span>
                        </div>
                        ${getModelPrediction(planet.p_xgb)}
                    </div>

                    <!-- RF -->
                    <div>
                        <div class="tooltip inline-flex items-center justify-center cursor-pointer">
                            <p class="text-sm text-gray-400">RF</p>
                            <span class="info-icon">i</span>
                        </div>
                        ${getModelPrediction(planet.p_rf)}
                    </div>

                </div>

                <h4 class="text-sm font-semibold text-indigo-400 mb-2 mt-4">Astrophysical data:</h4>
                <p><strong>Distance:</strong> ${planet.distance} parsecs</p>
                <p><strong>Radius:</strong> ${planet.radius} times the Earth's radius</p>
                <p><strong>Equilibrium Temperature:</strong> ${planet.temp} Kelvin</p>
                <p><strong>Transit Depth:</strong> ${planet.transitDepth}</p>
                <p><strong>Insolation Flux:</strong> ${planet.insolation} times the flux on Earth</p>

                <p class="mt-4 text-lg font-semibold ${planet.habitability === 'Habitável' ? 'text-green-400' : 'text-yellow-400'}">Habitat suitability: ${planet.habitability}</p>
    
            </div>
        `;
    } else {
        selectedKnownPlanetId = null;
        infoDiv.innerHTML = '<p class="text-sm text-gray-400 mt-4">Select a sky object in the menu above to see details and AI models predictions.</p>';
    }
}

// Função para carregar o dropdown de objetos celestes
function loadKnownPlanetsDropdown() {
    const select = document.getElementById('known-planets-select');
    // Limpa opções antigas, exceto o placeholder
    select.innerHTML = '<option value="">-- Select Sky Object --</option>'; 
    
    KNOWN_PLANETS.forEach(planet => {
        const option = document.createElement('option');
        option.value = planet.id;
        option.textContent = planet.name;
        select.appendChild(option);
    });
    // Tenta pré-selecionar o último ID conhecido, se houver
    select.value = selectedKnownPlanetId || '';
    displayKnownPlanetInfo(select.value); // Exibe info se algo for selecionado
}

// TELA 1: Funções de Abas

function showInputTab(tabId) {
    // Esconde todos os conteúdos de abas
    document.getElementById('known-planet-content').style.display = 'none';
    document.getElementById('manual-data-content').style.display = 'none';
    
    // Remove a classe 'active' de todos os botões
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active', 'bg-indigo-600', 'text-white');
        btn.classList.add('bg-indigo-900', 'text-indigo-200');
    });

    // Mostra o conteúdo da aba selecionada
    document.getElementById(tabId.replace('-tab', '-content')).style.display = 'block';

    // Adiciona a classe 'active' ao botão clicado
    const clickedButton = document.getElementById(tabId);
    clickedButton.classList.add('active', 'bg-indigo-600', 'text-white');
    clickedButton.classList.remove('bg-indigo-900', 'text-indigo-200');

    // Se for a aba de objetos celestes, carrega a lista
    if (tabId === 'known-planet-tab') {
        loadKnownPlanetsDropdown();
        // O displayKnownPlanetInfo será chamado no evento 'change' do select
    }
}

// TELA 1: Entrada de Código
function submitCode() {
    const activeTab = document.querySelector('.tab-button.active').id.replace('-tab', '');
    let targetCode = null;
    let planetData = {};

    if (activeTab === 'known-planet') {
        targetCode = selectedKnownPlanetId;
        const planet = KNOWN_PLANETS.find(p => p.id === targetCode);
        
        if (!planet) {
            alertUser("Please, select a sky object.", 'warning');
            return;
        }
        planetData = planet;
        isKnownPlanet = true; // Marca como planeta conhecido
    } else if (activeTab === 'manual-data') {
        // Coleta e validação dos dados manuais
        const d = parseFloat(document.getElementById('manual-distance').value);
        const r = parseFloat(document.getElementById('manual-radius').value);
        const t = parseFloat(document.getElementById('manual-temp').value);
        const td = parseFloat(document.getElementById('manual-transit-depth').value);
        const i = parseFloat(document.getElementById('manual-insolation').value);

        if ([d, r, t, td, i].some(isNaN) || [r, t, i].some(val => val <= 0)) {
            alertUser("Please, fill all the input fields.", 'warning');
            return;
        }
        
        // Cria um código temporário para a viagem
        targetCode = 'USER-' + Math.random().toString(36).substring(2, 6).toUpperCase();
        planetData = { 
            id: targetCode, 
            name: 'Custom Planet', 
            distance: d, 
            radius: r, 
            temp: t, 
            transitDepth: td, 
            insolation: i, 
            habitability: 'Waiting for Analysis'
        };
        isKnownPlanet = false; // Marca como planeta manual
    } else {
        alertUser("Select an input option.", 'warning');
        return;
    }

    // Armazena os dados para uso posterior na Tela 3
    localStorage.setItem('targetCode', targetCode);
    localStorage.setItem('planetData', JSON.stringify(planetData));
    localStorage.setItem('isKnownPlanet', isKnownPlanet);

    console.log("input: " + targetCode)

    const payload = planetData

    // Send the JSON to Flask
    fetch('/receive_json', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    })
    .then(response => response.json())
    .then(result => {
      console.log('Server response:', result);
    })
    .catch(error => {
      console.error('Error sending JSON:', error);
    });

}

// Função utilitária para exibir alertas em uma caixa customizada (substitui alert())
function alertUser(message, type = 'info') {
    const alertBox = document.getElementById('custom-alert');
    alertBox.textContent = message;
    alertBox.style.display = 'block';
    
    // Adiciona cores baseadas no tipo
    alertBox.classList.remove('bg-red-500', 'bg-yellow-500', 'bg-blue-500');
    if (type === 'error') alertBox.classList.add('bg-red-500');
    else if (type === 'warning') alertBox.classList.add('bg-yellow-500');
    else alertBox.classList.add('bg-blue-500');

    setTimeout(() => {
        alertBox.style.display = 'none';
    }, 3000);
}

// Inicializa o campo de estrelas e a tela inicial ao carregar
window.onload = function() {
    createStarField();
    loadKnownPlanetsDropdown(); // Chama a função para carregar o dropdown
}

