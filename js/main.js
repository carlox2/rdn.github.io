// Actualiza el ticker con valores en tiempo real al cargar la página
document.addEventListener('DOMContentLoaded', function() {
	// IDs de los activos y sus APIs
	const assets = [
		{ symbol: 'GGAL', type: 'stock', api: 'https://query1.finance.yahoo.com/v7/finance/quote?symbols=GGAL.BA' },
		{ symbol: 'YPF', type: 'stock', api: 'https://query1.finance.yahoo.com/v7/finance/quote?symbols=YPFD.BA' },
		{ symbol: 'PAMP', type: 'stock', api: 'https://query1.finance.yahoo.com/v7/finance/quote?symbols=PAMP.BA' },
		{ symbol: 'BTC', type: 'crypto', api: 'https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd' },
		{ symbol: 'ETH', type: 'crypto', api: 'https://api.coingecko.com/api/v3/simple/price?ids=ethereum&vs_currencies=usd' },
		{ symbol: 'XRP', type: 'crypto', api: 'https://api.coingecko.com/api/v3/simple/price?ids=ripple&vs_currencies=usd' }
	];

	const tickerTrack = document.querySelector('.ticker-track');
	if (!tickerTrack) return;

	// Helper para obtener variación (solo para stocks)
	function getStockData(api, symbol) {
		return fetch(api)
			.then(res => res.json())
			.then(data => {
				const quote = data.quoteResponse.result[0];
				return {
					symbol,
					price: quote.regularMarketPrice,
					change: quote.regularMarketChangePercent,
					arrow: quote.regularMarketChangePercent >= 0 ? 'up' : 'down'
				};
			});
	}

	// Helper para obtener precio cripto
	function getCryptoData(api, symbol) {
		return fetch(api)
			.then(res => res.json())
			.then(data => {
				let price = 0;
				if (symbol === 'BTC') price = data.bitcoin.usd;
				if (symbol === 'ETH') price = data.ethereum.usd;
				if (symbol === 'XRP') price = data.ripple.usd;
				return {
					symbol,
					price,
					change: null,
					arrow: 'up' // No se calcula variación
				};
			});
	}

	// Obtener todos los datos y actualizar el ticker
	Promise.all(assets.map(asset => {
		if (asset.type === 'stock') return getStockData(asset.api, asset.symbol);
		else return getCryptoData(asset.api, asset.symbol);
	})).then(results => {
		// Construir HTML del ticker
		let html = '';
		results.forEach((asset, idx) => {
			let arrow = asset.arrow === 'up' ? '<span class="arrow up">▲</span>' : '<span class="arrow down">▼</span>';
			let change = asset.change !== null ? `(${asset.change.toFixed(2)}%)` : '';
			let value = asset.symbol === 'BTC' || asset.symbol === 'ETH' || asset.symbol === 'XRP' ? asset.price.toLocaleString('en-US', {minimumFractionDigits:2, maximumFractionDigits:2}) : asset.price.toLocaleString('es-AR', {minimumFractionDigits:2, maximumFractionDigits:2});
			html += `<span class="stock ${asset.arrow}">${arrow} ${asset.symbol} ${value} ${change}</span>`;
			if (idx < results.length - 1) html += '<span class="separator">|</span>';
		});
		// Duplicar para animación infinita
		tickerTrack.innerHTML = html + html;
	});
});
document.addEventListener('DOMContentLoaded', function() {
	var enlaces = document.querySelectorAll('.expand-noticia');
	enlaces.forEach(function(enlace) {
		var noticia = enlace.nextElementSibling;
		if (noticia && noticia.classList.contains('noticia-completa')) {
			noticia.classList.remove('expanded');
			enlace.addEventListener('click', function(e) {
				e.preventDefault();
				noticia.classList.toggle('expanded');
				if (noticia.classList.contains('expanded')) {
					enlace.textContent = 'Ocultar nota completa';
				} else {
					enlace.textContent = 'Leer nota completa';
				}
			});
		}
	});
});
// Menú hamburguesa para móvil
const menuToggle = document.querySelector('.menu-toggle');
const menuLinks = document.querySelector('.menu-links');
if (menuToggle && menuLinks) {
    menuToggle.addEventListener('click', function() {
        menuLinks.classList.toggle('active');
    });
    // Cerrar menú al hacer clic fuera del menú o en un enlace
    document.addEventListener('click', function(e) {
        if (!menuLinks.contains(e.target) && !menuToggle.contains(e.target)) {
            menuLinks.classList.remove('active');
        }
    });
    menuLinks.querySelectorAll('a').forEach(function(link) {
        link.addEventListener('click', function() {
            menuLinks.classList.remove('active');
        });
    });
}
// Puedes agregar aquí tu código JavaScript personalizado para la página
// Por ejemplo, mostrar un mensaje en la consola:
console.log('Red De Noticias cargado correctamente');
