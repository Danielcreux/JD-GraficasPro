document.addEventListener('DOMContentLoaded', () => {
    let chartInstance = null;
    const chartTypeSelect = document.getElementById('chartType');
    const renderBtn = document.getElementById('renderBtn');
    const chartWrapper = document.getElementById('chartWrapper');
    const themeButtons = document.querySelectorAll('[data-theme]');
    const configPanel = document.getElementById('configPanel');

    // Cambiar tema
    themeButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const theme = btn.dataset.theme;
            document.body.dataset.theme = theme;
            window.dispatchEvent(new CustomEvent('themechange', { detail: theme }));
        });
    });

    function renderGrafica() {
        const tipo = chartTypeSelect.value;
        const ancho = parseInt(document.getElementById('chartWidth').value, 10);
        const alto = parseInt(document.getElementById('chartHeight').value, 10);
        const titulo = document.getElementById('chartTitle').value;
        const tooltip = document.getElementById('showTooltip').checked;
        const orientacion = document.getElementById('barOrientation').value;

        let datos;
        switch (tipo) {
            case 'barras':
                datos = datasets.ventasMensuales;
                break;
            case 'lineas':
                datos = datasets.tendenciaProductos;
                break;
            case 'circular':
                datos = datasets.distribucionUsuarios;
                break;
            case 'scatter':
                datos = datasets.dispersion;
                break;
        }

        if (chartInstance) chartInstance.destruir();

        const opciones = {
            ancho, alto,
            titulo,
            tooltip,
            orientacion,
            colores: JDUtils.generarPaleta(10, 70, 60)
        };

        switch (tipo) {
            case 'barras':
                chartInstance = new JDBarras('#chartWrapper', datos, opciones);
                break;
            case 'lineas':
                chartInstance = new JDLineas('#chartWrapper', datos, opciones);
                break;
            case 'circular':
                chartInstance = new JDCircular('#chartWrapper', datos, { ...opciones, tipo: 'pie' });
                break;
            case 'scatter':
                chartInstance = new JDScatter('#chartWrapper', datos, opciones);
                break;
        }

        // Escuchar eventos
        chartInstance.on('click', (dato) => console.log('Click en:', dato));
    }

    renderBtn.addEventListener('click', renderGrafica);

    // Render inicial
    renderGrafica();
});