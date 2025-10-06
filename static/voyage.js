let animationFrameId;

function startVoyageAnimation() {
    const canvas = document.getElementById('loading-canvas');
    const ctx = canvas.getContext('2d');
    canvas.style.display = 'block';

    // Garante que o canvas ocupa o espaço do contêiner
    const screen2 = document.getElementById('screen-2');
    if (screen2) {
        canvas.width = screen2.clientWidth * 0.5;
        canvas.height = 300; 
    } else {
         // Fallback
         canvas.width = 500;
         canvas.height = 300;
    }


    let frameCount = 0;
    const totalDurationFrames = 500; // Tempo de viagem simulado

    const animateVoyage = () => {
        frameCount++;
        
        // Limpa o canvas
        ctx.fillStyle = '#0d0a1b';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Desenha as linhas de velocidade (simulando warp/viagem)
        for (let i = 0; i < 50; i++) {
            const lineY = Math.random() * canvas.height;
            const lineLength = Math.random() * 50 + 20;
            const lineSpeed = Math.random() * 10 + 5;
            
            ctx.strokeStyle = `rgba(255, 255, 255, ${Math.random()})`;
            ctx.lineWidth = Math.random() * 2;
            ctx.beginPath();
            ctx.moveTo(Math.random() * canvas.width, lineY);
            ctx.lineTo(Math.random() * canvas.width, lineY + lineSpeed);
            ctx.stroke();
        }

        // Atualiza a narrativa (opcional, pode ser baseada no frameCount)
        const progress = frameCount / totalDurationFrames;
        
        if (progress < 1) {
            // Texto de progresso
            document.getElementById('travel-progress').textContent = `Progress: ${(progress * 100).toFixed(1)}%`;
            animationFrameId = requestAnimationFrame(animateVoyage);
        } else {
            // Viagem concluída, avança para a Tela 3
            cancelAnimationFrame(animationFrameId);
        }
    };
    
    animateVoyage();
}

const targetCode = localStorage.getItem('targetCode');
document.getElementById('travel-narrative').textContent = 
    `Initiating space travel to the star system ${targetCode}. Humanity is betting everything on this journey, it may allow it to escape the environmental problems in Earth...`;
console.log("loading: " + targetCode)

startVoyageAnimation();