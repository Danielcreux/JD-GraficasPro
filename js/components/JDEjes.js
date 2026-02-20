/**
 * JDEjes - Dibuja ejes X e Y con escalas
 */
class JDEjes {
    constructor(grafica, escalaX, escalaY, opciones = {}) {
        this.grafica = grafica;
        this.escalaX = escalaX;
        this.escalaY = escalaY;
        this.opciones = Object.assign({
            mostrarX: true,
            mostrarY: true,
            tituloX: '',
            tituloY: '',
            ticksX: 5,
            ticksY: 5,
            formatoX: (v) => v,
            formatoY: (v) => v
        }, opciones);
        this.grupoEjes = null;
        this.dibujar();
    }

    dibujar() {
        const g = JDSVGRenderer.crearGrupo({ class: 'jd-axis' });
        const ancho = this.grafica.anchoUtil;
        const alto = this.grafica.altoUtil;

        if (this.opciones.mostrarY) {
            // Eje Y
            const ejeY = JDSVGRenderer.crearLine(0, 0, 0, alto, { stroke: 'var(--axis-color)' });
            g.appendChild(ejeY);

            // Líneas de grid horizontales y ticks
            const ticksY = 5;
            for (let i = 0; i <= ticksY; i++) {
                const y = (i / ticksY) * alto;
                const valor = this.escalaY.invert ? this.escalaY.invert(y) : (1 - i/ticksY) * (this.escalaY.domain[1] - this.escalaY.domain[0]) + this.escalaY.domain[0];
                const line = JDSVGRenderer.crearLine(0, y, ancho, y, {
                    stroke: 'var(--grid-color)',
                    'stroke-dasharray': '3,3'
                });
                g.appendChild(line);

                const text = JDSVGRenderer.crearText(-8, y + 4, this.opciones.formatoY(valor), {
                    'text-anchor': 'end',
                    'font-size': '10px'
                });
                g.appendChild(text);
            }
        }

        if (this.opciones.mostrarX) {
            // Eje X
            const ejeX = JDSVGRenderer.crearLine(0, alto, ancho, alto, { stroke: 'var(--axis-color)' });
            g.appendChild(ejeX);

            // Ticks X
            const ticksX = 5;
            for (let i = 0; i <= ticksX; i++) {
                const x = (i / ticksX) * ancho;
                const valor = this.escalaX.invert ? this.escalaX.invert(x) : (i/ticksX) * (this.escalaX.domain[1] - this.escalaX.domain[0]) + this.escalaX.domain[0];
                const line = JDSVGRenderer.crearLine(x, 0, x, alto, {
                    stroke: 'var(--grid-color)',
                    'stroke-dasharray': '3,3'
                });
                g.appendChild(line);

                const text = JDSVGRenderer.crearText(x, alto + 20, this.opciones.formatoX(valor), {
                    'text-anchor': 'middle',
                    'font-size': '10px'
                });
                g.appendChild(text);
            }
        }

        this.grafica.grupoPrincipal.appendChild(g);
    }
}