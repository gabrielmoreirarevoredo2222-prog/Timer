const horas = document.getElementById('horas');
const minutos = document.getElementById('minutos');
const segundos = document.getElementById('segundos');

function atualizarRelogio() {
    const agora = new Date();

    horas.textContent = String(agora.getHours()).padStart(2, '0');
    minutos.textContent = String(agora.getMinutes()).padStart(2, '0');
    segundos.textContent = String(agora.getSeconds()).padStart(2, '0');
}

atualizarRelogio(); // mostra a hora já no carregamento
setInterval(atualizarRelogio, 1000);