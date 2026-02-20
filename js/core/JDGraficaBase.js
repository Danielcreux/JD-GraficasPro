/**
 * JDGraficaBase - Clase base para todas las gráficas
 */
class JDGraficaBase extends JDEventEmitter {
    constructor(selector, datos, opciones = {}) {
        super();
        this.selector = selector;
        this.datos = datos || [];
        this.opciones = Object.assign({
            titulo: '',
            ancho: 800,
            alto: 400,
            margin: { top: 40, right: 40, bottom: 60, left: 60 },
            colores: JDUtils.generarPaleta(10, 70, 60),
            animacion: true,
            tooltip: true,
            leyenda: true
        }, opciones);

        this.container = document.querySelector(selector);
        if (!this.container) throw new Error(`Selector ${selector} no encontrado`);

        this.svg = null;
        this.grupoPrincipal = null;
        this.tooltip = null;
        this.leyenda = null;
        this.ancho = this.opciones.ancho;
        this.alto = this.opciones.alto;
        this.margin = this.opciones.margin;
        this.anchoUtil = this.ancho - this.margin.left - this.margin.right;
        this.altoUtil = this.alto - this.margin.top - this.margin.bottom;

        this.inicializar();
    }

    inicializar() {
        this.container.innerHTML = '';
        this.container.style.position = 'relative';
        this.container.style.width = '100%';
        this.container.style.height = '100%';

        // Crear SVG
        this.svg = JDSVGRenderer.crearSVG(this.ancho, this.alto, `0 0 ${this.ancho} ${this.alto}`);
        this.svg.classList.add('jd-grafica');
        this.container.appendChild(this.svg);

        // Grupo principal desplazado según márgenes
        this.grupoPrincipal = JDSVGRenderer.crearGrupo({
            transform: `translate(${this.margin.left}, ${this.margin.top})`
        });
        this.svg.appendChild(this.grupoPrincipal);

        // Inicializar tooltip si está habilitado
        if (this.opciones.tooltip) {
            this.tooltip = document.createElement('div');
            this.tooltip.className = 'jd-tooltip';
            this.container.appendChild(this.tooltip);
        }

        // Inicializar leyenda si está habilitada
        if (this.opciones.leyenda) {
            this.leyenda = new JDLeyenda(this, this.datos, this.opciones.colores);
        }

        // Escuchar eventos de tema para actualizar colores si es necesario
        window.addEventListener('themechange', () => this.actualizarEstilos());
    }

    render() {
        // Método a implementar por cada subclase
        throw new Error('El método render() debe ser implementado');
    }

    actualizar(nuevosDatos) {
        this.datos = nuevosDatos;
        this.render();
        this.emit('update', nuevosDatos);
    }

    destruir() {
        this.container.innerHTML = '';
        if (this.tooltip) this.tooltip.remove();
        this.emit('destroy');
    }

    redimensionar(ancho, alto) {
        this.ancho = ancho;
        this.alto = alto;
        this.anchoUtil = ancho - this.margin.left - this.margin.right;
        this.altoUtil = alto - this.margin.top - this.margin.bottom;
        this.svg.setAttribute('width', ancho);
        this.svg.setAttribute('height', alto);
        this.svg.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
        this.render();
        this.emit('resize', { ancho, alto });
    }

    // Métodos para tooltip
    mostrarTooltip(contenido, x, y) {
        if (!this.tooltip) return;
        this.tooltip.innerHTML = contenido;
        this.tooltip.style.left = x + 'px';
        this.tooltip.style.top = y + 'px';
        this.tooltip.classList.add('visible');
    }

    ocultarTooltip() {
        if (!this.tooltip) return;
        this.tooltip.classList.remove('visible');
    }

    // Exportar a PNG (usando canvas)
    exportarPNG() {
        return new Promise((resolve, reject) => {
            const canvas = document.createElement('canvas');
            canvas.width = this.ancho;
            canvas.height = this.alto;
            const ctx = canvas.getContext('2d');
            // Dibujar fondo
            ctx.fillStyle = getComputedStyle(this.container).backgroundColor || '#fff';
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            // Convertir SVG a imagen
            const svgData = new XMLSerializer().serializeToString(this.svg);
            const img = new Image();
            img.onload = () => {
                ctx.drawImage(img, 0, 0);
                canvas.toBlob(blob => resolve(blob));
            };
            img.onerror = reject;
            img.src = 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svgData)));
        });
    }
}