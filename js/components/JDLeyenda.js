/**
 * JDLeyenda - Componente de leyenda con interactividad
 */
class JDLeyenda {
    constructor(grafica, series, colores) {
        this.grafica = grafica;
        this.series = series;
        this.colores = colores;
        this.estadoSeries = series.map(() => true); // true = visible
        this.container = null;
        this.elementos = [];
        this.inicializar();
    }

    inicializar() {
        this.container = document.createElement('div');
        this.container.className = 'jd-legend';
        this.grafica.container.appendChild(this.container);
        this.render();
    }

    render() {
        this.container.innerHTML = '';
        this.series.forEach((serie, idx) => {
            const item = document.createElement('div');
            item.className = 'jd-legend-item';
            if (!this.estadoSeries[idx]) item.classList.add('disabled');
            const color = document.createElement('span');
            color.className = 'jd-legend-color';
            color.style.backgroundColor = this.colores[idx % this.colores.length];
            const texto = document.createElement('span');
            texto.textContent = serie.nombre || `Serie ${idx+1}`;
            item.appendChild(color);
            item.appendChild(texto);
            item.addEventListener('click', () => {
                this.estadoSeries[idx] = !this.estadoSeries[idx];
                this.grafica.emit('legend-click', idx, this.estadoSeries[idx]);
                this.render();
            });
            this.container.appendChild(item);
            this.elementos.push(item);
        });
    }

    actualizarSeries(series) {
        this.series = series;
        this.estadoSeries = series.map(() => true);
        this.render();
    }
}