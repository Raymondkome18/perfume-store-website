function filterProducts(filterType, value) {
    const products = document.querySelectorAll('.best-sellers-card');
    products.forEach(product => {
        // normalize case for safe comparison
        const brand = product.dataset[filterType].toLowerCase();
        if (value.toLowerCase() === 'all' || brand === value.toLowerCase()) {
            product.style.display = 'block';
        } else {
            product.style.display = 'none';
        }
    });
}
