/**
 * JDScatter - Gráfica de dispersión con burbujas
 */
class JDScatter extends JDGraficaBase {
    constructor(selector, datos, opciones = {}) {
        super(selector, datos, opciones);
        this.render();
    }

    render() {
        this.grupoPrincipal.innerHTML = '';

        const puntos = this.datos; // espera [{ x, y, tamaño, categoria }]
        if (!puntos || puntos.length === 0) return;

        const xs = puntos.map(p => p.x);
        const ys = puntos.map(p => p.y);
        const minX = Math.min(...xs);
        const maxX = Math.max(...xs);
        const minY = Math.min(...ys);
        const maxY = Math.max(...ys);

        const escalaX = JDUtils.escalaLineal([minX, maxX], [0, this.anchoUtil]);
        const escalaY = JDUtils.escalaLineal([minY, maxY], [this.altoUtil, 0]);

        puntos.forEach((p, i) => {
            const cx = escalaX(p.x);
            const cy = escalaY(p.y);
            const r = p.tamaño ? Math.max(4, p.tamaño * 0.5) : 5;
            const circle = JDSVGRenderer.crearCircle(cx, cy, r, {
                fill: this.opciones.colores[i % this.opciones.colores.length],
                fillOpacity: 0.7,
                stroke: 'white',
                'stroke-width': 1,
                class: 'jd-dot',
                'data-x': p.x,
                'data-y': p.y
            });

            circle.addEventListener('mouseenter', (e) => {
                if (this.opciones.tooltip) {
                    this.mostrarTooltip(`(${p.x}, ${p.y})${p.categoria ? ' - ' + p.categoria : ''}`, e.clientX, e.clientY);
                }
            });
            circle.addEventListener('mouseleave', () => this.ocultarTooltip());

            this.grupoPrincipal.appendChild(circle);
        });

        new JDEjes(this, { domain: [minX, maxX] }, { domain: [minY, maxY] }, {
            formatoX: (v) => v,
            formatoY: (v) => v
        });
    }
}