// App.js - UI Logic and Dynamic Content Loading

const PRODUCTS = [
    { 
        id: 1, name: "The Void Essential", price: 999, mrp: 1499, discount: 33, folder: "tshirt_1", 
        images: ["image1.jpg", "image2.jpg", "image3.jpg", "image4.jpg"],
        desc: "The cornerstone of any minimalist wardrobe. Engineered from high-density 240GSM cotton, The Void Essential offers a structured drape and unparalleled comfort. Designed to withstand the test of time, both in style and durability.",
        specs: { material: "100% Premium Cotton", gsm: "240 GSM", fit: "Boxy Oversized", neck: "Double-Stitched Round", sleeve: "Elbow Length", pattern: "Solid Noir" }
    },
    { 
        id: 2, name: "Shadow Graphic Tee", price: 1299, mrp: 1899, discount: 31, folder: "tshirt_2", 
        images: ["image1.jpg", "image2.jpg"],
        desc: "Where darkness meets artistry. This piece features a sophisticated high-density shadow print that subtly shifts in the light. A perfect blend of street-culture aesthetic and high-fashion craftsmanship.",
        specs: { material: "Super-Combed Cotton", gsm: "220 GSM", fit: "Modern Regular", neck: "Ribbed Crew Neck", sleeve: "Classic Half", pattern: "High-Density Graphic" }
    },
    { 
        id: 3, name: "Monochrome Stitch", price: 1499, mrp: 2199, discount: 32, folder: "tshirt_3", 
        images: ["image1.png", "image2.png"],
        desc: "Beauty is in the details. The Monochrome Stitch features contrast-thread detailing that highlights the architectural construction of the garment. Each stitch is a testament to our commitment to minimalist precision.",
        specs: { material: "Luxury Pima Cotton", gsm: "240 GSM", fit: "Architectural Boxy", neck: "Reinforced Neckline", sleeve: "Drop Shoulder", pattern: "Contrast Overlock Stitch" }
    },
    { 
        id: 4, name: "Cityscape Noir", price: 1199, mrp: 1699, discount: 29, folder: "tshirt_4", 
        images: ["image1.png", "image2.png"],
        desc: "Inspired by the pulse of the urban night. This lightweight yet structured tee is designed for the modern explorer. Breathable, sleek, and finished with a subtle sheen that echoes the city lights.",
        specs: { material: "Lightweight Suima Cotton", gsm: "200 GSM", fit: "Standard Sleek", neck: "Round Neck", sleeve: "Half Sleeve", pattern: "Solid Matte" }
    },
    { 
        id: 5, name: "Heavyweight 240GSM", price: 1599, mrp: 2499, discount: 36, folder: "tshirt_5", 
        images: ["image1.png", "image2.png"],
        desc: "The ultimate heavyweight champion. We've pushed the limits of fabric density to create a T-shirt that feels like a second skin but wears like armor. No shrinking, no fading—just pure, heavy-duty style.",
        specs: { material: "Ultra-Heavy Cotton", gsm: "240 GSM", fit: "Signature Oversized", neck: "Thick Ribbed Neck", sleeve: "Half Sleeve", pattern: "Raw Texture" }
    },
    { 
        id: 6, name: "Run Sideline Cut", price: 1099, mrp: 1599, discount: 31, folder: "tshirt_6", 
        images: ["image1.png", "image2.png", "image3.png"],
        desc: "Engineered for movement. The Sideline Cut features a specialized panelling system that offers superior range of motion without sacrificing the clean Vastravybe silhouette. High-performance meets high-design.",
        specs: { material: "Cotton-Performance Blend", gsm: "180 GSM", fit: "Athletic Tapered", neck: "Flex Round Neck", sleeve: "Modern Short", pattern: "Side-Panelled" }
    },
    { 
        id: 7, name: "Minimalist Drop", price: 1299, mrp: 1799, discount: 28, folder: "tshirt_7", 
        images: ["image1.png", "image2.png"],
        desc: "The perfect drape doesn't happen by accident. Our Minimalist Drop is the result of months of pattern-making to achieve the ideal oversized silhouette that stays clean and sophisticated, never sloppy.",
        specs: { material: "100% Combed Cotton", gsm: "220 GSM", fit: "Relaxed Drop Shoulder", neck: "Clean Finish Neck", sleeve: "Half Sleeve", pattern: "Solid Minimalist" }
    },
    { 
        id: 8, name: "Oversized Ghost", price: 1399, mrp: 1999, discount: 30, folder: "tshirt_8", 
        images: ["image1.png", "image2.png"],
        desc: "Make a statement without saying a word. The Ghost Edition features a unique translucent print technology that appears and disappears depending on your surroundings. A phantom of the urban landscape.",
        specs: { material: "Premium Heavy Cotton", gsm: "240 GSM", fit: "Oversized", neck: "Round Neck", sleeve: "Half Sleeve", pattern: "Stealth Graphic" }
    },
    { 
        id: 9, name: "Spider Web Edition", price: 1699, mrp: 2599, discount: 35, folder: "tshirt_9", 
        images: ["image1.png", "image2.png", "image3.png"],
        desc: "A complex web of embroidery and style. This limited edition piece features over 50,000 individual stitches to create the intricate web motif. A true masterpiece of modern streetwear embroidery.",
        specs: { material: "Egyptian Giza Cotton", gsm: "240 GSM", fit: "Oversized Street", neck: "Ribbed Crew", sleeve: "Wide Half", pattern: "Ornate Embroidery" }
    },
    { 
        id: 10, name: "Whisk Premium", price: 1899, mrp: 2999, discount: 37, folder: "tshirt_10", 
        images: ["image1.png", "image2.png", "image3.png"],
        desc: "Our most luxurious creation yet. The Whisk Premium is crafted from a rare long-staple cotton blend that provides a silk-like touch with the durability of heavy denim. The pinnacle of the Vastravybe collection.",
        specs: { material: "Silk-Touch Cotton Blend", gsm: "260 GSM", fit: "Tailored Regular", neck: "Premium Bound Neck", sleeve: "Half Sleeve", pattern: "Deep Lustre Solid" }
    },
    { 
        id: 11, name: "Burst Cover Art", price: 1499, mrp: 2099, discount: 29, folder: "tshirt_11", 
        images: ["image1.jpg", "image2.jpg", "image3.jpg", "image4.jpg"],
        desc: "Where music and fashion collide. Featuring an abstract digital print inspired by avant-garde album covers, this tee is for those who live life loud. High-definition color depth on a matte-finish canvas.",
        specs: { material: "100% Fine Cotton", gsm: "210 GSM", fit: "Standard Modern", neck: "Round Neck", sleeve: "Half Sleeve", pattern: "High-Res Digital Art" }
    },
    { 
        id: 12, name: "Vybe Signature", price: 1999, mrp: 3499, discount: 43, folder: "tshirt_12", 
        images: ["image1.png", "image2.png", "image3.png", "image4.png"],
        desc: "The absolute zenith of our craft. Every signature detail—from the embossed logo to the high-neck ribbing—has been perfected for this release. Not just a T-shirt, but a statement of existence. The Vybe is real.",
        specs: { material: "Heritage 280GSM Cotton", gsm: "280 GSM", fit: "Ultimate Boxy", neck: "Double-Height High Neck", sleeve: "Extended Half", pattern: "3D Embossed Branding" }
    }
];

document.addEventListener('DOMContentLoaded', () => {
    updateCartCount();

    const productsGrid = document.getElementById('products-grid');
    if (productsGrid) {
        PRODUCTS.forEach(product => {
            const card = document.createElement('div');
            card.className = 'product-card fade-in-up';
            card.style.cursor = 'pointer';
            card.onclick = () => window.location.href = `product.html?id=${product.id}`;
            
            card.innerHTML = `
                <img src="images/${product.folder}/${product.images[0]}" alt="${product.name}" class="product-img" onerror="this.src='https://via.placeholder.com/350x350?text=Vastravybe'">
                <div class="product-info">
                    <h3 class="product-title">${product.name}</h3>
                    <div class="card-price-container">
                        <span class="card-current-price">₹${product.price}</span>
                        <span class="card-mrp">₹${product.mrp}</span>
                        <span class="card-discount">${product.discount}% OFF</span>
                    </div>
                </div>
            `;
            productsGrid.appendChild(card);
        });
    }

    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (productId && document.getElementById('product-container')) {
        const product = PRODUCTS.find(p => p.id == productId);
        if (product) renderProductDetails(product);
    }
});

function renderProductDetails(product) {
    document.getElementById('p-name').innerText = product.name;
    document.getElementById('p-price').innerText = `₹${product.price}`;
    document.getElementById('p-mrp').innerText = `₹${product.mrp}`;
    document.getElementById('p-desc').innerText = product.desc || "No description available.";
    document.getElementById('p-discount').innerText = `${product.discount}% OFF`;
    
    const mainImg = document.getElementById('main-product-image');
    mainImg.src = `images/${product.folder}/${product.images[0]}`;
    mainImg.onerror = () => mainImg.src = 'https://via.placeholder.com/600x800?text=Vastravybe';
    
    const thumbContainer = document.getElementById('product-thumbnails');
    if (thumbContainer) {
        thumbContainer.innerHTML = '';
        product.images.forEach((imgName, index) => {
            const img = document.createElement('img');
            img.src = `images/${product.folder}/${imgName}`;
            img.className = index === 0 ? 'thumb active' : 'thumb';
            img.onclick = () => {
                document.querySelectorAll('.thumb').forEach(t => t.classList.remove('active'));
                img.classList.add('active');
                mainImg.src = img.src;
            };
            thumbContainer.appendChild(img);
        });
    }

    const specsGrid = document.getElementById('specs-grid');
    if (specsGrid && product.specs) {
        specsGrid.innerHTML = '';
        const labels = { material: "Material", gsm: "GSM", fit: "Fit", neck: "Neck", sleeve: "Sleeve", pattern: "Pattern" };
        Object.keys(product.specs).forEach(key => {
            const item = document.createElement('div');
            item.className = 'info-item';
            item.innerHTML = `<label>${labels[key] || key}</label><span>${product.specs[key]}</span>`;
            specsGrid.appendChild(item);
        });
    }

    const sizeBtns = document.querySelectorAll('.size-btn');
    const urlParams = new URLSearchParams(window.location.search);
    const preselectedSize = urlParams.get('size');
    sizeBtns.forEach(btn => {
        if (preselectedSize && btn.innerText.toUpperCase() === preselectedSize.toUpperCase()) {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        }
        btn.onclick = () => {
            sizeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
        };
    });

    const sizeGuideLink = document.querySelector('.size-guide');
    const sizeModal = document.getElementById('size-modal');
    const closeModal = document.querySelector('.close-modal');
    if (sizeGuideLink) sizeGuideLink.onclick = () => sizeModal.style.display = 'flex';
    if (closeModal) closeModal.onclick = () => sizeModal.style.display = 'none';
}

function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const badge = document.getElementById('cart-count');
    if (badge) {
        badge.innerText = cart.reduce((acc, item) => acc + (item.quantity || 1), 0);
        badge.style.display = cart.length > 0 ? 'flex' : 'none';
    }
}

window.addToBag = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    const selectedSize = document.querySelector('.size-btn.active')?.innerText;
    if (!productId) return;
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const existingItem = cart.find(item => item.id == productId && item.size == selectedSize);
    if (existingItem) existingItem.quantity = (existingItem.quantity || 1) + 1;
    else cart.push({ id: productId, size: selectedSize, quantity: 1, timestamp: Date.now() });
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
    alert("Added to Bag!");
    window.location.href = "cart.html";
};

window.addToWishlist = function() {
    const urlParams = new URLSearchParams(window.location.search);
    const productId = urlParams.get('id');
    if (!productId) return;
    let wishlist = JSON.parse(localStorage.getItem('wishlist')) || [];
    if (!wishlist.includes(productId)) {
        wishlist.push(productId);
        localStorage.setItem('wishlist', JSON.stringify(wishlist));
    }
    alert("Added to Wishlist!");
    window.location.href = "wishlist.html";
};

window.togglePassword = function(inputId, iconSpan) {
    const input = document.getElementById(inputId);
    const eyeIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
    const eyeSlashIcon = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`;
    if (input.type === "password") { input.type = "text"; iconSpan.innerHTML = eyeSlashIcon; }
    else { input.type = "password"; iconSpan.innerHTML = eyeIcon; }
};

const SUN_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="4.22" x2="19.78" y2="5.64"></line></svg>`;
const MOON_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>`;

function initTheme() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') document.documentElement.setAttribute('data-theme', 'light');
    const themeBtns = document.querySelectorAll('.theme-toggle');
    themeBtns.forEach(btn => btn.innerHTML = savedTheme === 'light' ? MOON_ICON : SUN_ICON);
}

window.toggleTheme = function(btn) {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    let newTheme = 'dark';
    if (currentTheme !== 'light') { newTheme = 'light'; document.documentElement.setAttribute('data-theme', 'light'); btn.innerHTML = MOON_ICON; }
    else { document.documentElement.removeAttribute('data-theme'); btn.innerHTML = SUN_ICON; }
    localStorage.setItem('theme', newTheme);
};

initTheme();
document.addEventListener('DOMContentLoaded', initTheme);
