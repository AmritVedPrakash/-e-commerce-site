// js/products.js

// Dummy Product Data
const products = [
    { id: 1, name: "Elegant Minimalist Sofa", category: "Furniture", price: 799.99, rating: 4.5, image: "https://countrylivingprimitives.com/product_images/uploaded_images/vintage-creations-amish-handcrafted-dining-room-furniture.jpg", description: "A sleek and comfortable sofa for modern living spaces." },
    { id: 2, name: "Geometric Ceramic Vase", category: "Decor", price: 45.00, rating: 4.0, image: "https://i.pinimg.com/originals/23/a0/dc/23a0dc798ee1c06ddcecad542d8d5223.jpg", description: "Handcrafted ceramic vase with a unique geometric design." },
    { id: 3, name: "Scandinavian Oak Desk Lamp", category: "Lighting", price: 95.50, rating: 4.8, image: "https://images.unsplash.com/photo-1606170033648-5d55a3edf314?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Adjustable desk lamp with a warm oak finish." },
    { id: 4, name: "Luxury Chunky Knit Blanket", category: "Textiles", price: 120.00, rating: 4.7, image: "https://images.unsplash.com/photo-1622532470022-24107cac5ef3?q=80&w=1025&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Ultra-soft and warm blanket, perfect for cozy evenings." },
    { id: 5, name: "Abstract Canvas Wall Art", category: "Decor", price: 60.00, rating: 4.2, image: "https://images.unsplash.com/photo-1584589167171-541ce45f1eea?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Modern abstract art piece to enhance any room." },
    { id: 6, name: "Industrial Metal Bookshelf", category: "Furniture", price: 299.00, rating: 4.3, image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?q=80&w=1092&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Sturdy metal bookshelf with a minimalist industrial design." },
    { id: 7, name: "Smart LED Floor Lamp", category: "Lighting", price: 150.00, rating: 4.6, image: "https://images.unsplash.com/photo-1515948725-edac7b5bb0fc?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Voice-controlled LED floor lamp with adjustable brightness and color." },
    { id: 8, name: "Hand-Woven Area Rug", category: "Textiles", price: 180.00, rating: 4.4, image: "https://images.unsplash.com/photo-1562869929-bda0650edb1f?q=80&w=1184&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Soft, durable hand-woven rug made from natural fibers." },
    { id: 9, name: "Ceramic Coffee Table", category: "Furniture", price: 350.00, rating: 4.1, image: "https://plus.unsplash.com/premium_photo-1678074057896-eee996d4a23e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Stylish coffee table with a durable ceramic top." },
    { id: 10, name: "Decorative Throw Pillow", category: "Textiles", price: 30.00, rating: 3.9, image: "https://images.unsplash.com/photo-1655149238677-9b5cb1a0afc6?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Soft decorative pillow with a unique pattern." },
    { id: 11, name: "Desk Organizer Set", category: "Decor", price: 25.00, rating: 4.0, image: "https://plus.unsplash.com/premium_photo-1681046751337-740b6433b725?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Keep your workspace tidy with this elegant desk organizer." },
    { id: 12, name: "Modern Pendant Light", category: "Lighting", price: 85.00, rating: 4.5, image: "https://images.unsplash.com/photo-1507494924047-60b8ee826ca9?q=80&w=1073&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", description: "Sleek pendant light, perfect for kitchen islands." }
];

let filteredAndSortedProducts = [...products]; // Working copy of products

const productsGrid = document.getElementById('products-grid');
const categoryFiltersContainer = document.getElementById('category-filters');
const priceRangeRadios = document.querySelectorAll('input[name="price-range"]');
const sortByRadios = document.querySelectorAll('input[name="sort-by"]');
const clearFiltersBtn = document.querySelector('.clear-filters-btn');
const loader = document.querySelector('.loader');

// --- Helper Functions ---

function showLoader() {
    loader.style.display = 'block';
    productsGrid.style.minHeight = '200px'; // Prevent layout shift
}

function hideLoader() {
    loader.style.display = 'none';
    productsGrid.style.minHeight = 'auto';
}

function createProductCard(product) {
    const productCard = document.createElement('div');
    productCard.classList.add('product-card');
    productCard.innerHTML = `
        <div class="product-card-image">
            <img src="${product.image}" alt="${product.name}" loading="lazy">
        </div>
        <div class="product-card-info">
            <span class="category">${product.category}</span>
            <h3>${product.name}</h3>
            <p class="price">$${product.price.toFixed(2)}</p>
            <div class="product-card-actions">
                <button class="add-to-cart-btn">Add to Cart</button>
            </div>
        </div>
    `;
    // Add event listener for "Add to Cart" if needed (will be covered in Cart Page)
    return productCard;
}

function renderProducts(productsToRender) {
    showLoader();
    productsGrid.innerHTML = ''; // Clear existing products
    
    // Simulate a network request delay
    setTimeout(() => {
        if (productsToRender.length === 0) {
            productsGrid.innerHTML = '<p style="text-align: center; width: 100%; grid-column: 1 / -1;">No products found matching your criteria.</p>';
        } else {
            productsToRender.forEach(product => {
                productsGrid.appendChild(createProductCard(product));
            });
        }
        hideLoader();
    }, 500); // 500ms delay
}

function getUniqueCategories() {
    const categories = new Set(products.map(p => p.category));
    return Array.from(categories);
}

function renderCategoryFilters() {
    const categories = getUniqueCategories();
    categoryFiltersContainer.innerHTML = ''; // Clear previous
    categories.forEach(category => {
        const label = document.createElement('label');
        label.innerHTML = `
            <input type="checkbox" name="category" value="${category.toLowerCase()}"> ${category}
        `;
        categoryFiltersContainer.appendChild(label);
    });
    // Add event listeners to newly created checkboxes
    document.querySelectorAll('input[name="category"]').forEach(checkbox => {
        checkbox.addEventListener('change', applyFiltersAndSort);
    });
}

function applyFiltersAndSort() {
    let currentProducts = [...products];

    // 1. Filter by Category
    const selectedCategories = Array.from(document.querySelectorAll('input[name="category"]:checked'))
                                    .map(cb => cb.value);
    if (selectedCategories.length > 0) {
        currentProducts = currentProducts.filter(p => selectedCategories.includes(p.category.toLowerCase()));
    }

    // 2. Filter by Price Range
    const selectedPriceRange = document.querySelector('input[name="price-range"]:checked').value;
    switch (selectedPriceRange) {
        case 'under-50':
            currentProducts = currentProducts.filter(p => p.price < 50);
            break;
        case '50-100':
            currentProducts = currentProducts.filter(p => p.price >= 50 && p.price <= 100);
            break;
        case 'over-100':
            currentProducts = currentProducts.filter(p => p.price > 100);
            break;
        case 'all':
        default:
            // No price filtering
            break;
    }

    // 3. Sort
    const selectedSortBy = document.querySelector('input[name="sort-by"]:checked').value;
    switch (selectedSortBy) {
        case 'price-asc':
            currentProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-desc':
            currentProducts.sort((a, b) => b.price - a.price);
            break;
        case 'name-asc':
            currentProducts.sort((a, b) => a.name.localeCompare(b.name));
            break;
        case 'default':
        default:
            // Maintain original order or a default one if needed
            // For now, it will just keep the filtered order
            break;
    }

    filteredAndSortedProducts = currentProducts;
    renderProducts(filteredAndSortedProducts);
}

function clearAllFilters() {
    // Uncheck all category checkboxes
    document.querySelectorAll('input[name="category"]').forEach(checkbox => {
        checkbox.checked = false;
    });

    // Reset price range to 'All'
    document.querySelector('input[name="price-range"][value="all"]').checked = true;

    // Reset sort by to 'Default'
    document.querySelector('input[name="sort-by"][value="default"]').checked = true;

    applyFiltersAndSort(); // Re-apply filters to show all products
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    renderCategoryFilters(); // Populate category checkboxes

    // --- Category from URL ---
    const urlParams = new URLSearchParams(window.location.search);
    const urlCategory = urlParams.get('category');
    if (urlCategory) {
        // Pre-check the category filter if it exists
        const checkbox = Array.from(document.querySelectorAll('input[name="category"]'))
            .find(cb => cb.value.toLowerCase() === urlCategory.toLowerCase());
        if (checkbox) {
            checkbox.checked = true;
        }
    }

    // Initial render: filter by URL category if present
    if (urlCategory) {
        // Filter products by category (case-insensitive)
        filteredAndSortedProducts = products.filter(p => p.category.toLowerCase() === urlCategory.toLowerCase());
        renderProducts(filteredAndSortedProducts);
    } else {
        applyFiltersAndSort(); // Initial render of all products
    }

    // Add event listeners for price range radios
    priceRangeRadios.forEach(radio => {
        radio.addEventListener('change', applyFiltersAndSort);
    });

    // Add event listeners for sort by radios
    sortByRadios.forEach(radio => {
        radio.addEventListener('change', applyFiltersAndSort);
    });

    // Event listener for Clear Filters button
    clearFiltersBtn.addEventListener('click', clearAllFilters);
});