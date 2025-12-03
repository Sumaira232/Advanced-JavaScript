const productList = document.getElementById('productList');
const categoryFilter = document.getElementById('categoryFilter');
const sortPrice = document.getElementById('sortPrice');

let products = [];

// Fetch products from local JSON
const fetchProducts = async () => {
  try {
    const response = await fetch('products.json');
    products = await response.json();
    renderProducts(products);
  } catch (error) {
    productList.innerHTML = `<p>Error fetching products: ${error}</p>`;
  }
};

// Render products using ES6 features
const renderProducts = (items) => {
  if (items.length === 0) {
    productList.innerHTML = `<p>No products found!</p>`;
    return;
  }

  productList.innerHTML = items.map(({ id, name, category, price }) => `
    <div class="product-card">
      <p><strong>ID:</strong> ${id}</p>
      <h3>${name}</h3>
      <p><strong>Category:</strong> ${category}</p>
      <p><strong>Price:</strong> $${price}</p>
    </div>
  `).join('');
};

// Filter & Sort
const filterProducts = () => {
  let filtered = [...products]; // copy of array

  const category = categoryFilter.value;
  if (category !== 'All') {
    filtered = filtered.filter(item => item.category === category);
  }

  const sort = sortPrice.value;
  if (sort === 'asc') {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === 'desc') {
    filtered.sort((a, b) => b.price - a.price);
  }

  renderProducts(filtered);
};

// Event listeners
categoryFilter.addEventListener('change', filterProducts);
sortPrice.addEventListener('change', filterProducts);

// Initial fetch
fetchProducts();
