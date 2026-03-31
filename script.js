// Initialize an empty cart array to store added products
let cart = [];
//GET PRODUCT FRM DATA.JSON
fetch('./data.json')
  .then(response => response.json())
 .then(products => {
const grid = document.createElement('div');
grid.className = 'products-grid';
document.querySelector('.products-section').appendChild(grid);
//EACH PRODUCT GET THESE COMMAND 
products.forEach(product => {
  const card = document.createElement('div');
  card.className = 'product-card';
  card.innerHTML = `
    <img src="${product.image.desktop}" alt="${product.name}">
    <p class="product-category">${product.category}</p>
    <h3 class="product-name">${product.name}</h3>
    <p class="product-price">$${product.price.toFixed(2)}</p>
    <button class="add-to-cart-btn" data-name="${product.name}" data-price="${product.price}" data-thumbnail="${product.image.thumbnail}">
      <img src="./assets/images/icon-add-to-cart.svg" alt=""> Add to Cart
    </button>
  `;
  grid.appendChild(card);
});
//ADD TO CART FUNCTIONALITY click event for each add to cart button
document.querySelectorAll('.add-to-cart-btn').forEach(button => {
  button.addEventListener('click', function() {
const name = this.dataset.name;
const price = parseFloat(this.dataset.price);
const thumbnail = this.dataset.thumbnail;
// check if product already in cart
const existing = cart.find(item => item.name === name);
// if product already in cart increase quantity else add new product to cart
if (existing) {
  existing.quantity += 1;
} else {
  cart.push({ name, price, quantity: 1, thumbnail });
}
//LOG MY CART
  console.log(cart);
  updateCart();
});
  });
});

//my add to chart *your cart*
function updateCart() {
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);
  document.querySelector('#cart-count').textContent = cartCount;
  const cartPanel = document.querySelector('.cart-panel');

  if (cart.length === 0) {
    cartPanel.innerHTML = `
      <h2>Your Cart (<span id="cart-count">0</span>)</h2>
      <div class="cart-empty">
        <img src="./assets/images/illustration-empty-cart.svg" alt="empty cart">
        <p>Your added items will appear here</p>
      </div>
    `;
  } else {
    let itemsHTML = cart.map(item => `
      <div class="cart-item">
      <img src="${item.thumbnail}" alt="${item.name}">
        <div class="cart-item-info">
          <p class="cart-item-name">${item.name}</p>
          <p class="cart-item-details">
            <span class="cart-qty">${item.quantity}x</span>
            <span class="cart-price">@ $${item.price.toFixed(2)}</span>
            <span class="cart-total">$${(item.quantity * item.price).toFixed(2)}</span>
          </p>
        </div>
        <button class="remove-btn" data-name="${item.name}">
          <img src="./assets/images/icon-remove-item.svg" alt="remove">
        </button>
      </div>
    `).join('');

    cartPanel.innerHTML = `
      <h2>Your Cart (<span id="cart-count">${cartCount}</span>)</h2>
      ${itemsHTML}
      <div class="cart-total-section">
        <p>Order Total</p>
        <p class="order-total-amount">$${cart.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}</p>
      </div>
      <button class="confirm-order-btn">Confirm Order</button>
    `;

    document.querySelectorAll('.remove-btn').forEach(btn => {
      btn.addEventListener('click', function() {
        const name = this.dataset.name;
        cart = cart.filter(item => item.name !== name);
        updateCart();
      });
    });

    document.querySelector('.confirm-order-btn').addEventListener('click', function() {
      document.querySelector('#modal').style.display = 'flex';
      document.querySelector('#modal-items').innerHTML = cart.map(item => `
        <div class="modal-item">
          <img src="${item.thumbnail}" alt="${item.name}">
          <div class="modal-item-info">
            <p class="cart-item-name">${item.name}</p>
            <span class="cart-qty">${item.quantity}x</span>
            <span class="cart-price">@ $${item.price.toFixed(2)}</span>
          </div>
          <p class="order-total-amount">$${(item.quantity * item.price).toFixed(2)}</p>
        </div>
      `).join('');
    });

    document.querySelector('#new-order-btn').addEventListener('click', function() {
      cart = [];
      document.querySelector('#modal').style.display = 'none';
      updateCart();
    });
  }

  // runs every time , resets buttons when cart is empty!
  updateProductButtons();
}

// change add to cart button to + and - when item is in cart
function updateProductButtons() {
  document.querySelectorAll('.add-to-cart-btn').forEach(button => {
    const name = button.dataset.name;
    const cartItem = cart.find(item => item.name === name);

    if (cartItem) {
      button.innerHTML = `
        <button class="decrement" data-name="${name}">
          <img src="./assets/images/icon-decrement-quantity.svg" alt="-">
        </button>
        <span>${cartItem.quantity}</span>
        <button class="increment" data-name="${name}">
          <img src="./assets/images/icon-increment-quantity.svg" alt="+">
        </button>
      `;
      button.classList.add('active');

      // minus button - remove 1
      button.querySelector('.decrement').addEventListener('click', function(e) {
        e.stopPropagation();
        const item = cart.find(i => i.name === name);
        item.quantity -= 1;
        if (item.quantity === 0) {
          cart = cart.filter(i => i.name !== name);
        }
        updateCart();
      });

      // plus button - add 1
      button.querySelector('.increment').addEventListener('click', function(e) {
        e.stopPropagation();
        const item = cart.find(i => i.name === name);
        item.quantity += 1;
        updateCart();
      });

    } else {
      button.innerHTML = `
        <img src="./assets/images/icon-add-to-cart.svg" alt=""> Add to Cart
      `;
      button.classList.remove('active');
    }
  });
}

