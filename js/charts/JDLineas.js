/**
 * JDLineas - Gráfica de líneas con múltiples series y áreas
 */
class JDLineas extends JDGraficaBase {
    constructor(selector, datos, opciones = {}) {
        super(selector, datos, opciones);
        this.render();
    }

    render() {
        this.grupoPrincipal.innerHTML = '';

        // Suponemos datos como array de series: [{ nombre: 'Serie A', valores: [ {x, y} ] }]
        const series = this.datos;
        if (!series || series.length === 0) return;

        // Recolectar todos los puntos X
        const todosX = series.flatMap(s => s.valores.map(p => p.x));
        const minX = Math.min(...todosX);
        const maxX = Math.max(...todosX);
        const todosY = series.flatMap(s => s.valores.map(p => p.y));
        const minY = Math.min(...todosY);
        const maxY = Math.max(...todosY);

        const escalaX = JDUtils.escalaLineal([minX, maxX], [0, this.anchoUtil]);
        const escalaY = JDUtils.escalaLineal([minY, maxY], [this.altoUtil, 0]);

        series.forEach((serie, idx) => {
            const puntos = serie.valores.map(p => [escalaX(p.x), escalaY(p.y)]);
            const polyline = JDSVGRenderer.crearPolyline(puntos, {
                stroke: this.opciones.colores[idx % this.opciones.colores.length],
                fill: 'none',
                'stroke-width': 2,
                class: 'jd-line'
            });
            this.grupoPrincipal.appendChild(polyline);

            // Puntos
            if (this.opciones.puntos !== false) {
                serie.valores.forEach((p, i) => {
                    const circle = JDSVGRenderer.crearCircle(escalaX(p.x), escalaY(p.y), 4, {
                        fill: this.opciones.colores[idx % this.opciones.colores.length],
                        class: 'jd-dot',
                        'data-serie': serie.nombre,
                        'data-x': p.x,
                        'data-y': p.y
                    });
                    circle.addEventListener('mouseenter', (e) => {
                        if (this.opciones.tooltip) {
                            this.mostrarTooltip(`${serie.nombre}: (${p.x}, ${p.y})`, e.clientX, e.clientY);
                        }
                    });
                    circle.addEventListener('mouseleave', () => this.ocultarTooltip());
                    this.grupoPrincipal.appendChild(circle);
                });
            }
        });

        new JDEjes(this, { domain: [minX, maxX] }, { domain: [minY, maxY] }, {
            formatoX: (v) => v,
            formatoY: (v) => JDUtils.formatoNumero(v, 0)
        });
    }
}