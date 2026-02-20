/**
 * JDBarras - Gráfica de barras verticales/horizontales, agrupadas, apiladas
 */
class JDBarras extends JDGraficaBase {
    constructor(selector, datos, opciones = {}) {
        super(selector, datos, opciones);
        this.tipoBarras = opciones.tipoBarras || 'vertical'; // vertical, horizontal, stacked, grouped
        this.orientacion = opciones.orientacion || 'vertical';
        this.render();
    }

    render() {
        // Limpiar grupo principal
        this.grupoPrincipal.innerHTML = '';

        const datos = this.datos;
        if (!datos || datos.length === 0) return;

        const anchoBar = this.anchoUtil / datos.length * 0.8;
        const escalaY = JDUtils.escalaLineal([0, Math.max(...datos.map(d => d.valor))], [this.altoUtil, 0]);

        datos.forEach((d, i) => {
            const x = i * (this.anchoUtil / datos.length) + (this.anchoUtil / datos.length - anchoBar) / 2;
            const altura = this.altoUtil - escalaY(d.valor);
            const y = escalaY(d.valor);

            const rect = JDSVGRenderer.crearRect(x, y, anchoBar, altura, {
                fill: this.opciones.colores[i % this.opciones.colores.length],
                class: 'jd-bar',
                'data-index': i,
                'data-valor': d.valor,
                'data-etiqueta': d.etiqueta || ''
            });

            // Eventos
            rect.addEventListener('mouseenter', (e) => {
                if (this.opciones.tooltip) {
                    const contenido = `${d.etiqueta}: ${d.valor}`;
                    this.mostrarTooltip(contenido, e.clientX, e.clientY);
                }
                this.emit('hover', d, i);
            });
            rect.addEventListener('mouseleave', () => this.ocultarTooltip());
            rect.addEventListener('click', () => this.emit('click', d, i));

            this.grupoPrincipal.appendChild(rect);
        });

        // Dibujar ejes
        const escalaX = { domain: [0, datos.length] }; // solo para ticks
        new JDEjes(this, escalaX, { domain: [0, Math.max(...datos.map(d => d.valor))] }, {
            formatoY: (v) => JDUtils.formatoNumero(v, 0)
        });

        // Animación
        if (this.opciones.animacion) {
            this.grupoPrincipal.querySelectorAll('.jd-bar').forEach(rect => {
                rect.style.transformOrigin = this.orientacion === 'vertical' ? 'bottom' : 'left';
                rect.classList.add('jd-animate-bar');
            });
        }
    }
}