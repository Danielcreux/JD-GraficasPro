/**
 * JDCircular - Gráfica de pastel o anillo
 */
class JDCircular extends JDGraficaBase {
    constructor(selector, datos, opciones = {}) {
        super(selector, datos, opciones);
        this.tipo = opciones.tipo || 'pie'; // pie, doughnut
        this.radioInterno = opciones.radioInterno || 0.5; // para doughnut
        this.render();
    }

    render() {
        this.grupoPrincipal.innerHTML = '';

        const datos = this.datos;
        if (!datos || datos.length === 0) return;

        const total = datos.reduce((sum, d) => sum + d.valor, 0);
        const centroX = this.anchoUtil / 2;
        const centroY = this.altoUtil / 2;
        const radio = Math.min(this.anchoUtil, this.altoUtil) * 0.4;

        let anguloInicio = 0;
        datos.forEach((d, i) => {
            const anguloFin = anguloInicio + (d.valor / total) * 2 * Math.PI;
            const x1 = centroX + radio * Math.cos(anguloInicio);
            const y1 = centroY + radio * Math.sin(anguloInicio);
            const x2 = centroX + radio * Math.cos(anguloFin);
            const y2 = centroY + radio * Math.sin(anguloFin);
            const largeArc = (anguloFin - anguloInicio) > Math.PI ? 1 : 0;

            let dPath = `M ${centroX} ${centroY} L ${x1} ${y1} A ${radio} ${radio} 0 ${largeArc} 1 ${x2} ${y2} Z`;
            if (this.tipo === 'doughnut') {
                // Para doughnut, dibujar un anillo
                const radioInt = radio * this.radioInterno;
                const xi1 = centroX + radioInt * Math.cos(anguloInicio);
                const yi1 = centroY + radioInt * Math.sin(anguloInicio);
                const xi2 = centroX + radioInt * Math.cos(anguloFin);
                const yi2 = centroY + radioInt * Math.sin(anguloFin);
                dPath = `M ${x1} ${y1} A ${radio} ${radio} 0 ${largeArc} 1 ${x2} ${y2} L ${xi2} ${yi2} A ${radioInt} ${radioInt} 0 ${largeArc} 0 ${xi1} ${yi1} Z`;
            }

            const path = JDSVGRenderer.crearPath(dPath, {
                fill: this.opciones.colores[i % this.opciones.colores.length],
                stroke: 'white',
                'stroke-width': '1',
                class: 'jd-arc',
                'data-index': i,
                'data-valor': d.valor
            });

            path.addEventListener('mouseenter', (e) => {
                if (this.opciones.tooltip) {
                    this.mostrarTooltip(`${d.etiqueta}: ${d.valor} (${((d.valor/total)*100).toFixed(1)}%)`, e.clientX, e.clientY);
                }
            });
            path.addEventListener('mouseleave', () => this.ocultarTooltip());

            this.grupoPrincipal.appendChild(path);

            anguloInicio = anguloFin;
        });
    }
}