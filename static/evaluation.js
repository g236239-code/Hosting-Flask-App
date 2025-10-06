// TELA 3: Chegada ao Destino e Avaliação da IA

ExoplanetViability = null

fetch('/Suitability')
  .then(response => {
    if (!response.ok) {
      throw new Error('Network response was not ok');
    }
    return response.json();
  })
  .then(data => {
    console.log(data)
    ExoplanetViability = data.suitability;
  })
  .catch(error => {
    console.error('Error fetching JSON:', error);
});

function displayDestination() {
    const targetCode = localStorage.getItem('targetCode');
    const planetData = JSON.parse(localStorage.getItem('planetData'));
    const isKnown = localStorage.getItem('isKnownPlanet') === 'true';

    document.getElementById('destination-title').textContent = `We arrived at the system ${targetCode}!`;
    document.getElementById('star-visualization').innerHTML = '<div class="text-6xl text-yellow-400">☀️</div>'; // Simula a estrela

    let isPlanetFound;
    let resultText;
    
    if (isKnown) {
        // Para objetos celestes conhecidos, o resultado depende da flag 'is_planet'
        isPlanetFound = planetData.is_planet;
        resultText = isPlanetFound 
            ? `The ${targetCode} host the exoplanet ${planetData.name} of status: ${planetData.habitability}.`
            : `The object ${planetData.name} was classified as a false positive by our models.`;

    } else {
        // Para dados manuais, usamos a simulação da IA
        isPlanetFound = ExoplanetViability;
        if (isPlanetFound) {
            resultText = `The planet characteristics are compatible with the detection of a new exoplanet!`;
        } else {
            resultText = `The AI classified ${targetCode} as a false positive, Humanity could not find a new home.`;
        }
    }

    // Mascote anuncia a avaliação
    const mascotMessage = document.getElementById('ia-mascot-message');
    
    if (isPlanetFound) {
        mascotMessage.textContent = `AI: analysis concluded! ${resultText} It is possible that humans aboard a spaceship will have a future on a new planet...`;
        document.getElementById('ia-result-content').innerHTML = `
        <p class="text-xl mt-4 text-green-400 font-bold">Further evaluations are necessary. The colonization will need guidance...</p>
        <a href="/earth">
            <button onclick="setTimeout(() => switchScreen(4), 1000)" 
                class="mt-4 px-6 py-3 bg-indigo-600 hover:bg-indigo-700 rounded-lg text-white font-bold transition duration-300 transform hover:scale-105">
                Optimize AI to find the best chance for Humanity
            </button>
        </a>
    `;
    } else {
        mascotMessage.textContent = `AI: analysis concluded. ${resultText}`;
        document.getElementById('ia-result-content').innerHTML = `
            <p class="text-xl mt-4 text-red-400 font-bold">MISSION FAIL</p>
            <p class="text-sm text-gray-400"> The humans aboard perished without a planet to migrate to. They needed more data or a better model!</p>
            <a href="/start">
                <button 
                    class="mt-4 px-6 py-3 bg-red-600 hover:bg-red-700 rounded-lg text-white font-bold transition duration-300 transform hover:scale-105">
                    Go Back in Time
                </button>
            </a>
        `;
    }
}

displayDestination()