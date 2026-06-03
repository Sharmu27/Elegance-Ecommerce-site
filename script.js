
// 1. PRODUCT DATA ARRAY

const products = [
  // ELECTRONICS
  { 
    id: 1,  
    name: 'Wireless Noise-Cancelling Headphones', 
    category: 'electronics', 
    price: 299, 
    oldPrice: 349, 
    emoji: '🎧', 
    rating: 4.8, 
    reviews: 342, 
    badge: 'hot',  
    tags: ['Wireless','ANC','Premium Sound'],       
    desc: 'Experience audio like never before with 40-hour battery life, adaptive noise cancellation, and studio-quality sound. Foldable design with plush ear cushions for all-day comfort.' 
  },
  { 
    id: 2,  
    name: 'Mechanical Gaming Keyboard',           
    category: 'electronics', 
    price: 149, 
    oldPrice: null, 
    emoji: '⌨️', 
    rating: 4.6, 
    reviews: 218, 
    badge: 'new',  
    tags: ['Mechanical','RGB','Gaming'],             
    desc: 'Tactile Cherry MX switches, per-key RGB lighting, and aircraft-grade aluminum frame. Zero compromise on performance or aesthetics.' 
  },
  { 
    id: 3,  
    name: 'Ultrawide Curved Monitor',             
    category: 'electronics', 
    price: 499, 
    oldPrice: null, 
    emoji: '🖥️', 
    rating: 4.9, 
    reviews: 87,  
    badge: null,  
    tags: ['4K','Ultrawide','144Hz'],                 
    desc: '34-inch curved IPS display with 144Hz refresh rate and AMD FreeSync Premium. Your productivity and gaming sessions will never be the same.' 
  },
  { 
    id: 4,  
    name: 'Smart Fitness Watch',                  
    category: 'electronics', 
    price: 229, 
    oldPrice: 279, 
    emoji: '⌚', 
    rating: 4.5, 
    reviews: 512, 
    badge: 'sale', 
    tags: ['Health','GPS','Waterproof'],              
    desc: 'Track heart rate, blood oxygen, sleep cycles, and 80+ sports modes. 14-day battery life in a sleek stainless steel design.' 
  },
  { 
    id: 5,  
    name: 'Portable Bluetooth Speaker',          
    category: 'electronics', 
    price: 89,  
    oldPrice: null, 
    emoji: '🔊', 
    rating: 4.4, 
    reviews: 633, 
    badge: null,  
    tags: ['Waterproof','Portable','360 Sound'],      
    desc: 'IP67 waterproof, 24-hour playtime, and 360° omnidirectional sound. Drop-proof and adventure-ready. Pair two for true stereo.' 
  },
  { 
    id: 6,  
    name: 'Wireless Charging Pad',               
    category: 'electronics', 
    price: 45,  
    oldPrice: null, 
    emoji: '🔋', 
    rating: 4.3, 
    reviews: 290, 
    badge: 'new',  
    tags: ['15W Fast Charge','Multi-Device','Qi'],   
    desc: 'Charge up to 3 devices simultaneously. 15W fast wireless charging with intelligent heat management. Compatible with all Qi-enabled devices.' 
  },

  // CLOTHING
  { 
    id: 7,  
    name: 'Merino Wool Crewneck',    
    category: 'clothing', 
    price: 185, 
    oldPrice: null, 
    emoji: '🧥', 
    rating: 4.9, 
    reviews: 145, 
    badge: 'new',  
    tags: ['Merino Wool','Sustainable','Slim Fit'],   
    desc: 'Crafted from 100% fine merino wool, this crewneck offers natural temperature regulation and a buttery-soft feel against the skin. Responsibly sourced.' 
  },
  { 
    id: 8,  
    name: 'Slim-Fit Chino Trousers', 
    category: 'clothing', 
    price: 120, 
    oldPrice: 150, 
    emoji: '👖', 
    rating: 4.6, 
    reviews: 220, 
    badge: 'sale', 
    tags: ['Stretch','Wrinkle-Free','Smart Casual'],  
    desc: '2-way stretch fabric that moves with you, wrinkle-resistant finish, and a tailored silhouette. The perfect bridge between casual and formal.' 
  },
  { 
    id: 9,  
    name: 'Classic Oxford Shirt',    
    category: 'clothing', 
    price: 95,  
    oldPrice: null, 
    emoji: '👔', 
    rating: 4.7, 
    reviews: 388, 
    badge: null,  
    tags: ['Cotton','Button-Down','Versatile'],        
    desc: 'Premium 100% cotton oxford with button-down collar. Timeless design that transitions seamlessly from boardroom to brunch.' 
  },
  { 
    id: 10, 
    name: 'Lightweight Down Jacket', 
    category: 'clothing', 
    price: 240, 
    oldPrice: 290, 
    emoji: '🧣', 
    rating: 4.8, 
    reviews: 175, 
    badge: 'sale', 
    tags: ['Insulated','Packable','Water-Resistant'],  
    desc: '650-fill power down in a water-resistant shell. Packs into its own pocket for effortless travel. Warmth without the bulk.' 
  },
  { 
    id: 11, 
    name: 'Essential White T-Shirt', 
    category: 'clothing', 
    price: 45,  
    oldPrice: null, 
    emoji: '👕', 
    rating: 4.5, 
    reviews: 901, 
    badge: 'hot',  
    tags: ['Pima Cotton','Relaxed Fit','Everyday'],   
    desc: 'Heavyweight pima cotton with a relaxed fit and reinforced stitching. The essential tee, elevated. Pre-washed for softness from day one.' 
  },
  { 
    id: 12, 
    name: 'Tailored Blazer',         
    category: 'clothing', 
    price: 380, 
    oldPrice: null, 
    emoji: '🎩', 
    rating: 4.9, 
    reviews: 63,  
    badge: null,  
    tags: ['Italian Wool','Structured','Formal'],      
    desc: 'Single-breasted blazer in lightweight Italian wool blend. Half-canvas construction ensures a drape that ages beautifully and holds its shape.' 
  },

  // ACCESSORIES
  { 
    id: 13, 
    name: 'Leather Bifold Wallet', 
    category: 'accessories', 
    price: 79,  
    oldPrice: null, 
    emoji: '👛', 
    rating: 4.7, 
    reviews: 456, 
    badge: null,  
    tags: ['Full-Grain Leather','Slim','RFID Block'],  
    desc: 'Full-grain vegetable-tanned leather that develops a rich patina with use. RFID-blocking technology with 8 card slots and a cash compartment.' 
  },
  { 
    id: 14, 
    name: 'Canvas Tote Bag',       
    category: 'accessories', 
    price: 55,  
    oldPrice: null, 
    emoji: '👜', 
    rating: 4.5, 
    reviews: 318, 
    badge: 'new',  
    tags: ['Organic Canvas','Everyday','Durable'],     
    desc: 'Heavy-duty organic cotton canvas with leather-reinforced handles and a zippered inner pocket. Holds up to 40 lbs. Designed to last a lifetime.' 
  },
  { 
    id: 15, 
    name: 'Aviator Sunglasses',    
    category: 'accessories', 
    price: 165, 
    oldPrice: 200, 
    emoji: '🕶️', 
    rating: 4.8, 
    reviews: 271, 
    badge: 'sale', 
    tags: ['Polarized','UV400','Metal Frame'],          
    desc: 'Polarized lenses with 100% UV400 protection in a lightweight metal frame. Anti-scratch and anti-reflective coating. Comes with premium leather case.' 
  },
  { 
    id: 16, 
    name: 'Minimalist Watch',      
    category: 'accessories', 
    price: 325, 
    oldPrice: null, 
    emoji: '🕰️', 
    rating: 4.9, 
    reviews: 134, 
    badge: 'hot',  
    tags: ['Swiss Movement','Sapphire Crystal','5ATM'], 
    desc: 'Swiss quartz movement, scratch-resistant sapphire crystal glass, and brushed stainless steel case. Water-resistant to 50m. The watch you wear forever.' 
  },
  { 
    id: 17, 
    name: 'Silver Chain Necklace', 
    category: 'accessories', 
    price: 98,  
    oldPrice: null, 
    emoji: '📿', 
    rating: 4.6, 
    reviews: 195, 
    badge: null,  
    tags: ['Sterling Silver','18" Chain','Unisex'],    
    desc: '925 sterling silver with tarnish-resistant coating. Adjustable 18" chain with secure lobster clasp. A subtle statement piece for every outfit.' 
  },
  { 
    id: 18, 
    name: 'Leather Belt',          
    category: 'accessories', 
    price: 65,  
    oldPrice: null, 
    emoji: '🎗️', 
    rating: 4.4, 
    reviews: 340, 
    badge: null,  
    tags: ['Full-Grain','Brass Buckle','1.25" Width'],  
    desc: 'Single-piece full-grain leather with a solid brass buckle. No bonding agents or corrected grain. The last belt you will ever need to buy.' 
  },

  // HOME & LIVING
  { 
    id: 19, 
    name: 'Scented Soy Candle',        
    category: 'home', 
    price: 42,  
    oldPrice: null, 
    emoji: '🕯️', 
    rating: 4.8, 
    reviews: 567, 
    badge: 'hot',  
    tags: ['Soy Wax','60hr Burn','Hand-Poured'],       
    desc: 'Hand-poured 100% soy wax candle with cotton wick. Notes of cedarwood, sandalwood, and amber. 60+ hour burn time in a reusable glass vessel.' 
  },
  { 
    id: 20, 
    name: 'Pour-Over Coffee Maker',    
    category: 'home', 
    price: 68,  
    oldPrice: null, 
    emoji: '☕', 
    rating: 4.9, 
    reviews: 412, 
    badge: 'new',  
    tags: ['Borosilicate Glass','BPA-Free','Easy Clean'], 
    desc: 'Heat-resistant borosilicate glass carafe with stainless steel filter. No paper filters needed. Brews 600ml of exceptionally clean, nuanced coffee.' 
  },
  { 
    id: 21, 
    name: 'Linen Throw Pillow Set',    
    category: 'home', 
    price: 88,  
    oldPrice: 110, 
    emoji: '🛋️', 
    rating: 4.6, 
    reviews: 231, 
    badge: 'sale', 
    tags: ['European Flax','Set of 2','Machine Wash'],  
    desc: 'Pre-washed European flax linen in a set of two 50x50cm pillowcases. Hidden zipper closure. The texture only gets better with every wash.' 
  },
  { 
    id: 22, 
    name: 'Bamboo Cutting Board',      
    category: 'home', 
    price: 38,  
    oldPrice: null, 
    emoji: '🍽️', 
    rating: 4.7, 
    reviews: 188, 
    badge: null,  
    tags: ['Bamboo','Anti-Microbial','Large 18x12"'],   
    desc: 'Sustainably harvested bamboo with natural antimicrobial properties. Juice groove, non-slip feet, and integrated handle. Gentle on knife edges.' 
  },
  { 
    id: 23, 
    name: 'Ceramic Planter Set',       
    category: 'home', 
    price: 52,  
    oldPrice: null, 
    emoji: '🪴', 
    rating: 4.5, 
    reviews: 143, 
    badge: 'new',  
    tags: ['Handmade','Drainage Hole','Set of 3'],      
    desc: 'Handmade ceramic planters in 3 complementary sizes. Matte glaze finish with drainage holes and removable bamboo saucers. Each piece is unique.' 
  },
  { 
    id: 24, 
    name: 'Merino Wool Throw Blanket', 
    category: 'home', 
    price: 145, 
    oldPrice: null, 
    emoji: '🧶', 
    rating: 4.9,reviews: 98,badge: null,tags: ['Merino Wool','130x180cm','Hypoallergenic'],desc: 'Pure New Zealand merino wool woven into a generous 130x180cm throw. Naturally temperature-regulating, hypoallergenic, and incredibly soft.'
}
];
//  2. STATE ENVIRONMENT
 let currentCategory = 'all';
 let maxPrice = 500;
 let cartItems = [];
 // 3. PRODUCT DISPLAY LIST GENERATOR// 
function renderProducts(list) {
     const grid = document.getElementById('productGrid');
     grid.innerHTML = '';
     // Basic pluralization check using string accumulation
     let itemLabel = 'items';
     if (list.length === 1) {
        itemLabel = 'item';
    }
    document.getElementById('resultCount').textContent = list.length + ' ' + itemLabel;
    // Empty response screen generator
    if (list.length === 0) {
        grid.innerHTML = `
         <div class="empty-state"> <div class="empty-state-icon">🔍</div> <h3>No products found</h3> <p>Try adjusting your filters or explore a different category.</p> </div>;
         `
        return;
    }
    // Draw cards sequentially
    list.forEach(function(product) {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.onclick = function() {
            openModal(product);
        };
        let badgeHTML = '';
        if (product.badge) {
            badgeHTML = '' + product.badge + '';
        }
        let oldPriceHTML = '';
        if (product.oldPrice) {
            oldPriceHTML = '$' + product.oldPrice + '';
        }
        const ratingRounded = Math.round(product.rating);
        const starsString = '★'.repeat(ratingRounded) + '☆'.repeat(5 - ratingRounded);
        card.innerHTML =
    badgeHTML +
    '<div class="card-img-wrap">' +
        '<span class="product-emoji">' + product.emoji + '</span>' +
        '<div class="card-quick-add">View Details →</div>' +
    '</div>' +
    '<div class="card-body">' +
        '<p class="card-category">' + product.category + '</p>' +
        '<p class="card-name">' + product.name + '</p>' +
        '<div class="card-footer">' +
            '<div>' +
                '<span class="card-price">$' + product.price + '</span>' +
                oldPriceHTML +
            '</div>' +
            '<div class="card-rating">' +
                '<span class="stars">' + starsString + '</span> ' +
                product.rating +
            '</div>' +
        '</div>' +
    '</div>';
        grid.appendChild(card);
    });
}
// 4. SORTING AND FILTRATION PIPELINE
 function applyFilters() {
    let filtered = products.filter(function (product) {

        // Category check
        const matchCategory =
            (currentCategory === 'all' || product.category === currentCategory);

        // Price range slider check
        const matchPrice = (product.price <= maxPrice);

        // Checkbox rating matrix check
        const checkedCheckboxes =
            document.querySelectorAll('.rating-cb:checked');

        let matchRating = true;

        if (checkedCheckboxes.length > 0) {
            let selectedRatingsValues = [];

            checkedCheckboxes.forEach(function (cb) {
                selectedRatingsValues.push(parseFloat(cb.value));
            });

            const minimumAllowedRating =
                Math.min.apply(Math, selectedRatingsValues);

            matchRating = (product.rating >= minimumAllowedRating);
        }

        return matchCategory && matchPrice && matchRating;
    });

    // Evaluate explicit ordering parameters
    const selectedSortType = document.getElementById('sortBy').value;

    if (selectedSortType === 'price-asc') {
        filtered.sort((a, b) => a.price - b.price);
    } else if (selectedSortType === 'price-desc') {
        filtered.sort((a, b) => b.price - a.price);
    } else if (selectedSortType === 'rating') {
        filtered.sort((a, b) => b.rating - a.rating);
    } else if (selectedSortType === 'name') {
        filtered.sort((a, b) => a.name.localeCompare(b.name));
    }

    renderProducts(filtered);
}

// Category selection modifier called by layout navbar buttons
function filterCategory(categoryKey, clickedButton) {
    currentCategory = categoryKey;

    document.querySelectorAll('.category-btn').forEach(function (btn) {
        btn.classList.remove('active');
    });

    clickedButton.classList.add('active');

    const categoryHeaderTitlesMap = {
        all: 'All Products',
        electronics: 'Electronics',
        clothing: 'Clothing',
        accessories: 'Accessories',
        home: 'Home & Living'
    };

    document.getElementById('areaTitle').innerHTML =
        categoryHeaderTitlesMap[categoryKey] || categoryKey;

    applyFilters();
}

function updatePrice(currentSliderValue) {
    maxPrice = parseInt(currentSliderValue);

    document.getElementById('priceVal').textContent =
        '$' + currentSliderValue;

    applyFilters();
}

function resetFilters() {
    currentCategory = 'all';
    maxPrice = 500;

    document.getElementById('priceRange').value = 500;
    document.getElementById('priceVal').textContent = '$500';
    document.getElementById('sortBy').value = 'default';

    document.querySelectorAll('.rating-cb').forEach(function (checkbox) {
        checkbox.checked = false;
    });

    document.querySelectorAll('.category-btn').forEach(function (btn) {
        btn.classList.remove('active');
    });

    document.querySelector('.category-btn').classList.add('active');

    document.getElementById('areaTitle').innerHTML = 'All Products';

    applyFilters();
    showToast('Filters reset successfully');
}

// 5. PRODUCT DETAILS MODAL VIEW CONTROLLERS

function openModal(product) {
    const roundedStarsValue = Math.round(product.rating);

    const modalStarsString =
        '★'.repeat(roundedStarsValue) +
        '☆'.repeat(5 - roundedStarsValue);

    document.getElementById('modalEmoji').textContent = product.emoji;
    document.getElementById('modalCat').textContent = product.category;
    document.getElementById('modalName').textContent = product.name;

    document.getElementById('modalRating').innerHTML =
        `<span class="stars">${modalStarsString}</span> ${product.rating} &nbsp; (${product.reviews} reviews)`;

    document.getElementById('modalDesc').textContent = product.desc;
    document.getElementById('modalPrice').textContent = '$' + product.price;

    document.getElementById('modalPriceOld').textContent =
        product.oldPrice ? '$' + product.oldPrice : '';

    let tagSpansHTML = '';

    product.tags.forEach(function (t) {
        tagSpansHTML += '' + t + '';
    });

    document.getElementById('modalTags').innerHTML = tagSpansHTML;

    document.getElementById('modalAddBtn').onclick = function () {
        addToCart(product);
        closeModalBtn();
    };

    document.getElementById('modalOverlay').classList.add('open');
    document.body.style.overflow = 'hidden';
}

function closeModal(eventInstance) {
    if (eventInstance.target === document.getElementById('modalOverlay')) {
        closeModalBtn();
    }
}

function closeModalBtn() {
    document.getElementById('modalOverlay').classList.remove('open');
    document.body.style.overflow = '';
}

// 6. SHOPPING CART MANAGEMENT LOGIC

function addToCart(product) {
    let existingCartItem = null;

    // Use a classic loop block instead of complex array prototype tools
    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].id === product.id) {
            existingCartItem = cartItems[i];
            break;
        }
    }

    if (existingCartItem) {
        existingCartItem.qty++;
    } else {
        // Explicit structural values mapping properties list definitions
        cartItems.push({
            id: product.id,
            name: product.name,
            price: product.price,
            emoji: product.emoji,
            qty: 1
        });
    }

    updateCartUI();
    showToast('Added ' + product.name + ' to cart');
}

function removeFromCart(targetId) {
    cartItems = cartItems.filter(function (item) {
        return item.id !== targetId;
    });

    updateCartUI();
}

function changeQty(targetId, modificationValue) {
    let currentItem = null;

    for (let i = 0; i < cartItems.length; i++) {
        if (cartItems[i].id === targetId) {
            currentItem = cartItems[i];
            break;
        }
    }

    if (!currentItem) return;

    currentItem.qty += modificationValue;

    if (currentItem.qty <= 0) {
        removeFromCart(targetId);
    } else {
        updateCartUI();
    }
}

function updateCartUI() {

    // Save active array down directly inside local state persistence properties
    localStorage.setItem(
        'myProjectCart',
        JSON.stringify(cartItems)
    );

    let totalItemCount = 0;

    cartItems.forEach(function (item) {
        totalItemCount += item.qty;
    });

    document.getElementById('cartCount').textContent = totalItemCount;

    const itemsPanelContainer =
        document.getElementById('cartItems');

    const footerPanelContainer =
        document.getElementById('cartFooter');

    if (cartItems.length === 0) {

        itemsPanelContainer.innerHTML = `
            <div class="cart-empty">
                <div class="cart-empty-icon">🛒</div>
                <p>Your cart is empty</p>
            </div>
        `;

        footerPanelContainer.innerHTML = '';
        return;
    }

    let cartItemsHTML = '';

    cartItems.forEach(function (item) {
        cartItemsHTML += `
            <div class="cart-item">
                <div class="cart-item-emoji">${item.emoji}</div>

                <div class="cart-item-info">
                    <p class="cart-item-name">${item.name}</p>
                    <p class="cart-item-price">$${item.price}</p>

                    <div class="cart-qty">
                        <button class="qty-btn"
                            onclick="changeQty(${item.id}, -1)">−</button>

                        <span class="qty-num">${item.qty}</span>

                        <button class="qty-btn"
                            onclick="changeQty(${item.id}, 1)">+</button>
                    </div>
                </div>

                <button class="cart-item-del"
                    onclick="removeFromCart(${item.id})">✕</button>
            </div>
        `;
    });

    itemsPanelContainer.innerHTML = cartItemsHTML;

    let calculatedGrandTotal = 0;

    cartItems.forEach(function (item) {
        calculatedGrandTotal += (item.price * item.qty);
    });

    footerPanelContainer.innerHTML = `
        <div class="cart-total-row">
            <span class="cart-total-label">Total</span>
            <span class="cart-total-price">
                $${calculatedGrandTotal.toFixed(2)}
            </span>
        </div>

        <button class="checkout-btn"
            onclick="showToast('Checkout complete!')">
            Proceed to Checkout
        </button>
    `;
}

function toggleCart() {
    document.getElementById('cartPanel').classList.toggle('open');
    document.getElementById('cartOverlay').classList.toggle('open');
}

// 7. TOAST FEEDBACK NOTIFICATIONS WINDOWS MANAGER

function showToast(notificationMessage) {
    const toastElement = document.getElementById('toast');

    toastElement.textContent = notificationMessage;
    toastElement.classList.add('show');

    setTimeout(function () {
        toastElement.classList.remove('show');
    }, 2500);
}

// 8. RUNTIME INITIALIZER ACTIONS CALLER

const storedCartDataString = localStorage.getItem('myProjectCart');

if (storedCartDataString) {
    cartItems = JSON.parse(storedCartDataString);
    updateCartUI();
}
renderProducts(products);
// NAVIGATION INFORMATION POPUP CONTROLLERS

function showCollections() {

    let collectionsMessage ='Collections\n\n' +
        'Explore our premium collections:\n' +
        '• Electronics\n' +
        '• Clothing\n' +
        '• Accessories\n' +
        '• Home & Living';

    alert(collectionsMessage);
}

function showAbout() {

    let aboutMessage ='About ELEGANCE\n\n' +
        'ELEGANCE is a premium shopping experience featuring carefully curated products across multiple categories.\n\n' +
        'Created as a web project workspace.';

    alert(aboutMessage);
}

  
 