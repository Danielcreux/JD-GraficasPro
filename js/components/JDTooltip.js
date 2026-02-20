/**
 * JDTooltip - Componente de tooltip reutilizable
 * Nota: La funcionalidad está integrada en la clase base, pero aquí se puede personalizar.
 * Por simplicidad, usamos el de la base, pero este archivo podría contener lógica de posicionamiento avanzada.
 */
class JDTooltip {
    constructor(contenedor) {
        this.contenedor = contenedor;
        this.elemento = document.createElement('div');
        this.elemento.className = 'jd-tooltip';
        this.contenedor.appendChild(this.elemento);
        this.visible = false;
    }

    mostrar(html, x, y) {
        this.elemento.innerHTML = html;
        // Ajustar para que no se salga de la pantalla
        const ancho = this.elemento.offsetWidth;
        const alto = this.elemento.offsetHeight;
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        if (x + ancho > windowWidth) x = windowWidth - ancho - 10;
        if (y + alto > windowHeight) y = windowHeight - alto - 10;
        this.elemento.style.left = x + 'px';
        this.elemento.style.top = y + 'px';
        this.elemento.classList.add('visible');
        this.visible = true;
    }

    ocultar() {
        this.elemento.classList.remove('visible');
        this.visible = false;
    }
}