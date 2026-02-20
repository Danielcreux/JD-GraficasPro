/**
 * JDUtils - Utilidades matemáticas, de formato y colores
 */
const JDUtils = (function() {
    // Escalas
    function escalaLineal(dominio, rango) {
        const [dMin, dMax] = dominio;
        const [rMin, rMax] = rango;
        const pendiente = (rMax - rMin) / (dMax - dMin);
        return (valor) => rMin + (valor - dMin) * pendiente;
    }

    function escalaBand(dominio, rango, padding = 0.1) {
        const [rMin, rMax] = rango;
        const paso = (rMax - rMin) / dominio.length;
        const ancho = paso * (1 - padding);
        return {
            posicion: (i) => rMin + i * paso + (paso - ancho) / 2,
            ancho: ancho
        };
    }

    // Formato de números
    function formatoNumero(valor, decimales = 0, tipo = 'numero') {
        if (tipo === 'moneda') {
            return '$' + valor.toFixed(decimales).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        }
        if (tipo === 'porcentaje') {
            return (valor * 100).toFixed(decimales) + '%';
        }
        return valor.toFixed(decimales).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    }

    // Colores
    function generarPaleta(n, saturación = 70, luminosidad = 60) {
        const colores = [];
        for (let i = 0; i < n; i++) {
            const tono = (i * 360 / n) % 360;
            colores.push(`hsl(${tono}, ${saturación}%, ${luminosidad}%)`);
        }
        return colores;
    }

    function mezclarColores(color1, color2, peso) {
        // Asume formato hex #RRGGBB
        const hex = (c) => parseInt(c.slice(1), 16);
        const r1 = (hex(color1) >> 16) & 0xff;
        const g1 = (hex(color1) >> 8) & 0xff;
        const b1 = hex(color1) & 0xff;
        const r2 = (hex(color2) >> 16) & 0xff;
        const g2 = (hex(color2) >> 8) & 0xff;
        const b2 = hex(color2) & 0xff;
        const r = Math.round(r1 * (1 - peso) + r2 * peso);
        const g = Math.round(g1 * (1 - peso) + g2 * peso);
        const b = Math.round(b1 * (1 - peso) + b2 * peso);
        return `#${((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1)}`;
    }

    // Estadísticas básicas
    function media(arr) {
        return arr.reduce((a,b) => a + b, 0) / arr.length;
    }

    function tendenciaLineal(puntos) {
        // puntos: array de [x,y]
        const n = puntos.length;
        const sumX = puntos.reduce((s, p) => s + p[0], 0);
        const sumY = puntos.reduce((s, p) => s + p[1], 0);
        const sumXY = puntos.reduce((s, p) => s + p[0]*p[1], 0);
        const sumX2 = puntos.reduce((s, p) => s + p[0]*p[0], 0);
        const pendiente = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const intercepto = (sumY - pendiente * sumX) / n;
        return { pendiente, intercepto };
    }

    // DOM helpers
    function throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    return {
        escalaLineal,
        escalaBand,
        formatoNumero,
        generarPaleta,
        mezclarColores,
        media,
        tendenciaLineal,
        throttle
    };
})();