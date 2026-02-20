/**
 * JDSVGRenderer - Creador de elementos SVG con utilidades
 */
const JDSVGRenderer = (function() {
    function crearSVG(ancho, alto, viewBox = null) {
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('width', ancho);
        svg.setAttribute('height', alto);
        if (viewBox) {
            svg.setAttribute('viewBox', viewBox);
        } else {
            svg.setAttribute('viewBox', `0 0 ${ancho} ${alto}`);
        }
        svg.classList.add('jd-svg');
        return svg;
    }

    function crearRect(x, y, ancho, alto, attrs = {}) {
        const rect = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
        rect.setAttribute('x', x);
        rect.setAttribute('y', y);
        rect.setAttribute('width', ancho);
        rect.setAttribute('height', alto);
        Object.entries(attrs).forEach(([k, v]) => rect.setAttribute(k, v));
        return rect;
    }

    function crearCircle(cx, cy, r, attrs = {}) {
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', cx);
        circle.setAttribute('cy', cy);
        circle.setAttribute('r', r);
        Object.entries(attrs).forEach(([k, v]) => circle.setAttribute(k, v));
        return circle;
    }

    function crearLine(x1, y1, x2, y2, attrs = {}) {
        const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
        line.setAttribute('x1', x1);
        line.setAttribute('y1', y1);
        line.setAttribute('x2', x2);
        line.setAttribute('y2', y2);
        Object.entries(attrs).forEach(([k, v]) => line.setAttribute(k, v));
        return line;
    }

    function crearPolyline(puntos, attrs = {}) {
        const poly = document.createElementNS('http://www.w3.org/2000/svg', 'polyline');
        poly.setAttribute('points', puntos.map(p => p.join(',')).join(' '));
        Object.entries(attrs).forEach(([k, v]) => poly.setAttribute(k, v));
        return poly;
    }

    function crearPath(d, attrs = {}) {
        const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        path.setAttribute('d', d);
        Object.entries(attrs).forEach(([k, v]) => path.setAttribute(k, v));
        return path;
    }

    function crearText(x, y, texto, attrs = {}) {
        const text = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        text.setAttribute('x', x);
        text.setAttribute('y', y);
        Object.entries(attrs).forEach(([k, v]) => text.setAttribute(k, v));
        text.textContent = texto;
        return text;
    }

    function crearGrupo(attrs = {}) {
        const g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        Object.entries(attrs).forEach(([k, v]) => g.setAttribute(k, v));
        return g;
    }

    // Gradientes
    function crearGradienteLineal(id, x1, y1, x2, y2, stops) {
        const grad = document.createElementNS('http://www.w3.org/2000/svg', 'linearGradient');
        grad.setAttribute('id', id);
        grad.setAttribute('x1', x1);
        grad.setAttribute('y1', y1);
        grad.setAttribute('x2', x2);
        grad.setAttribute('y2', y2);
        stops.forEach(({offset, color, opacity = 1}) => {
            const stop = document.createElementNS('http://www.w3.org/2000/svg', 'stop');
            stop.setAttribute('offset', offset);
            stop.setAttribute('stop-color', color);
            stop.setAttribute('stop-opacity', opacity);
            grad.appendChild(stop);
        });
        return grad;
    }

    return {
        crearSVG,
        crearRect,
        crearCircle,
        crearLine,
        crearPolyline,
        crearPath,
        crearText,
        crearGrupo,
        crearGradienteLineal
    };
})();