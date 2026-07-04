document.addEventListener('DOMContentLoaded', () => {
  const footer = document.querySelector('.footer-content p');
  if (footer) {
    footer.innerHTML += ` <br />© ${new Date().getFullYear()} Timeless Lebanon`;
  }

  const signupOverlay = document.getElementById('signupOverlay');
  const siteShell = document.getElementById('siteShell');
  const signupForm = document.getElementById('signupForm');
  const signupMessage = document.getElementById('signupMessage');
  const signupName = document.getElementById('signupName');
  const signupPhone = document.getElementById('signupPhone');
  const storageKey = 'watch-house-lebanon-signup';
  const listingStorageKey = 'watch-house-listings';
  const cartStorageKey = 'watch-house-cart';
  const listingForm = document.getElementById('listingForm');
  const listingFormMessage = document.getElementById('listingFormMessage');
  const listingFeed = document.getElementById('listingFeed');
  const listingSearch = document.getElementById('listingSearch');
  const listingCategoryFilter = document.getElementById('listingCategoryFilter');
  const listingSortFilter = document.getElementById('listingSortFilter');
  const clearFiltersBtn = document.getElementById('clearFiltersBtn');
  const listingCount = document.getElementById('listingCount');
  const cartItems = document.getElementById('cartItems');
  const cartSummary = document.getElementById('cartSummary');
  const checkoutBtn = document.getElementById('checkoutBtn');
  const checkoutMessage = document.getElementById('checkoutMessage');
  const listingModal = document.getElementById('listingModal');
  const modalContent = document.getElementById('modalContent');
  const closeModalBtn = document.getElementById('closeModalBtn');

  // ===== ADMIN PANEL =====
  const adminOverlay = document.getElementById('adminOverlay');
  const adminForm = document.getElementById('adminForm');
  const adminPassword = document.getElementById('adminPassword');
  const adminMessage = document.getElementById('adminMessage');
  const adminToggleBtn = document.getElementById('adminToggleBtn');
  const adminPanel = document.getElementById('adminPanel');
  const closeAdminBtn = document.getElementById('closeAdminBtn');
  const adminTabBtns = document.querySelectorAll('.admin-tab-btn');
  const adminTabContents = document.querySelectorAll('.admin-tab-content');
  const saveSiteSettingsBtn = document.getElementById('saveSiteSettingsBtn');
  const settingsMessage = document.getElementById('settingsMessage');
  const adminCardTitle = document.getElementById('adminCardTitle');
  const adminCardDesc = document.getElementById('adminCardDesc');
  const adminSubmitBtn = document.getElementById('adminSubmitBtn');

  const adminStorageKey = 'watch-house-admin-password';
  const siteSettingsKey = 'watch-house-site-settings';
  let isAdminLoggedIn = false;

  const escapeHtml = (value = '') => String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

  const loadData = (key, fallback = []) => {
    try {
      const stored = localStorage.getItem(key);
      return stored ? JSON.parse(stored) : fallback;
    } catch {
      return fallback;
    }
  };

  const saveData = (key, value) => {
    localStorage.setItem(key, JSON.stringify(value));
  };

  const loadListings = () => loadData(listingStorageKey, []);
  const saveListings = (listings) => saveData(listingStorageKey, listings);
  const loadCart = () => loadData(cartStorageKey, []);
  const saveCart = (cart) => saveData(cartStorageKey, cart);
  let activeSearch = '';
  let activeCategory = '';
  let activeSort = 'newest';

  const seedListings = () => {
    const existing = loadListings();
    if (existing.length) return;

    const sampleListings = [
      {
        id: crypto.randomUUID(),
        title: 'Rolex Oyster Strap',
        brand: 'Rolex',
        model: 'Oyster',
        category: 'Accessories',
        price: 180,
        details: 'Original stainless steel strap in excellent condition. Great for daily wear.',
        sellerName: 'Mira',
        sellerPhone: '+961 71 234 567',
        location: 'Beirut',
        condition: 'Excellent',
        paymentMethods: 'Cash or transfer',
        negotiable: true,
        isTrusted: true,
        rating: 4.9,
        reviews: 12,
        imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23d4b16e%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22none%22 stroke=%22%23f3d7aa%22 stroke-width=%228%22/%3E%3Crect x=%2295%22 y=%2250%22 width=%2210%22 height=%2240%22 fill=%22%232b241d%22/%3E%3Crect x=%2250%22 y=%2295%22 width=%22100%22 height=%2210%22 fill=%22%232b241d%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%226%22 fill=%22%232b241d%22/%3E%3C/svg%3E',
        createdAt: Date.now(),
        chat: [{ sender: 'buyer', text: 'Is it still available?', time: '10:10' }],
      },
      {
        id: crypto.randomUUID(),
        title: 'Omega Seamaster',
        brand: 'Omega',
        model: 'Seamaster',
        category: 'Used',
        price: 3200,
        details: 'Serviced recently, full box and papers, ready for collection.',
        sellerName: 'Ali',
        sellerPhone: '+961 70 111 222',
        location: 'Tripoli',
        condition: 'Very good',
        paymentMethods: 'Transfer only',
        negotiable: false,
        isTrusted: true,
        rating: 4.8,
        reviews: 8,
        imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%235a6f7d%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22none%22 stroke=%22%23a0b5c7%22 stroke-width=%228%22/%3E%3Crect x=%2295%22 y=%2250%22 width=%2210%22 height=%2240%22 fill=%22%232b241d%22/%3E%3Crect x=%2250%22 y=%2295%22 width=%22100%22 height=%2210%22 fill=%22%232b241d%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%226%22 fill=%22%232b241d%22/%3E%3C/svg%3E',
        createdAt: Date.now() - 86400000,
        chat: [{ sender: 'seller', text: 'Happy to share more details.', time: '09:15' }],
      },
      {
        id: crypto.randomUUID(),
        title: 'Vintage Chronograph',
        brand: 'Vintage',
        model: 'Chronograph',
        category: 'Vintage',
        price: 950,
        details: 'Classic heritage piece with a beautiful patina and strong character.',
        sellerName: 'Sami',
        sellerPhone: '+961 03 444 555',
        location: 'Saida',
        condition: 'Good',
        paymentMethods: 'Cash on pickup',
        negotiable: true,
        isTrusted: false,
        rating: 4.6,
        reviews: 3,
        imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%238b7355%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22none%22 stroke=%22%23c9a876%22 stroke-width=%228%22/%3E%3Crect x=%2295%22 y=%2250%22 width=%2210%22 height=%2240%22 fill=%22%232b241d%22/%3E%3Crect x=%2250%22 y=%2295%22 width=%22100%22 height=%2210%22 fill=%22%232b241d%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%226%22 fill=%22%232b241d%22/%3E%3C/svg%3E',
        createdAt: Date.now() - 172800000,
        chat: [],
      },
    ];

    saveListings(sampleListings);
  };

  const getListingStatus = (listing) => {
    const messages = listing.chat || [];
    const lastMessage = messages[messages.length - 1];
    const text = lastMessage?.text || '';

    if (/accept/i.test(text)) return { label: 'Sold', className: 'status-sold' };
    if (/decline/i.test(text)) return { label: 'Offer pending', className: 'status-pending' };
    if (/available/i.test(text)) return { label: 'Available', className: 'status-available' };
    if (/not available/i.test(text)) return { label: 'Sold', className: 'status-sold' };
    if (/offer/i.test(text)) return { label: 'Offer pending', className: 'status-pending' };
    return { label: 'Available', className: 'status-available' };
  };

  const renderListings = () => {
    const listings = loadListings();
    const filteredListings = listings.filter((listing) => {
      const haystack = `${listing.title || ''} ${listing.brand || ''} ${listing.model || ''} ${listing.category || ''}`.toLowerCase();
      const matchesSearch = !activeSearch || haystack.includes(activeSearch.toLowerCase());
      const matchesCategory = !activeCategory || listing.category === activeCategory;
      return matchesSearch && matchesCategory;
    });

    // Sort listings
    const sorted = [...filteredListings].sort((a, b) => {
      if (activeSort === 'price-low') return (a.price || 0) - (b.price || 0);
      if (activeSort === 'price-high') return (b.price || 0) - (a.price || 0);
      // newest (default)
      return (b.createdAt || 0) - (a.createdAt || 0);
    });

    if (!listingFeed) return;

    if (!sorted.length) {
      listingFeed.innerHTML = '<p class="cart-summary">No matches found. Try adjusting your search or filters to see more listings.</p>';
      if (listingCount) listingCount.textContent = '0 listings';
      return;
    }

    listingFeed.innerHTML = sorted.map((listing) => {
      const status = getListingStatus(listing);
      return `
        <article class="listing-card">
          <div class="listing-image-wrapper">
            <img src="${listing.imageUrl}" alt="${escapeHtml(listing.title || 'Watch')}" class="listing-image" />
            <div class="listing-overlay">
              <button type="button" class="btn btn-primary small" data-action="view" data-id="${listing.id}">View & buy</button>
            </div>
          </div>
          <div class="listing-card-content">
            <div class="action-row">
              <span class="eyebrow">${escapeHtml(listing.category || 'Listing')}</span>
              <span class="listing-status ${status.className}">${escapeHtml(status.label)}</span>
            </div>
            <h3>${escapeHtml(listing.title || `${listing.brand} ${listing.model}`)}</h3>
            <p class="listing-seller-badge">
              <strong>By ${escapeHtml(listing.sellerName || 'Seller')}</strong>
              <span class="seller-rating">★ ${Number(listing.rating || 0).toFixed(1)} (${listing.reviews || 0})</span>
              ${listing.isTrusted ? '<span class="trusted-check">✓</span>' : ''}
            </p>
            <p class="listing-excerpt">${escapeHtml((listing.details || 'No description yet.').substring(0, 90))}${(listing.details || '').length > 90 ? '...' : ''}</p>
            <div class="listing-meta">
              <span class="meta-pill">${escapeHtml(listing.condition || 'Good')}</span>
              <span class="meta-pill">${escapeHtml(listing.paymentMethods || 'Cash or transfer')}</span>
              ${listing.negotiable ? '<span class="meta-pill accent">Negotiable</span>' : ''}
            </div>
            <div class="listing-footer">
              <div>
                <span class="listing-price">$${Number(listing.price || 0).toLocaleString()}</span>
                <p class="listing-location">📍 ${escapeHtml(listing.location || 'Unknown')}</p>
              </div>
              <button type="button" class="btn btn-secondary small" data-action="ask-availability" data-id="${listing.id}">Ask availability</button>
            </div>
          </div>
        </article>
      `;
    }).join('');

    if (listingCount) listingCount.textContent = `${sorted.length} listing${sorted.length === 1 ? '' : 's'}`;
  };

  const renderCart = () => {
    const cart = loadCart();
    if (!cartItems) return;

    if (!cart.length) {
      cartItems.innerHTML = '<p class="cart-summary">Your cart is empty. Browse listings and add watches to compare or buy.</p>';
      if (cartSummary) cartSummary.innerHTML = `<strong>Total:</strong> $0`;
      return;
    }

    const total = cart.reduce((sum, item) => sum + (Number(item.price || 0)), 0);

    cartItems.innerHTML = cart.map((item) => `
      <div class="cart-item">
        <div class="cart-item-info">
          <strong>${escapeHtml(item.title || item.brand || 'Listing')}</strong>
          <span>$${Number(item.price || 0).toLocaleString()}</span>
        </div>
        <button type="button" class="quick-checkout-btn ${item.selected ? 'is-selected' : ''}" data-action="toggle-checkout" data-id="${item.id}" aria-label="Select for checkout">${item.selected ? '✓' : '•'}</button>
      </div>
    `).join('');

    if (cartSummary) cartSummary.innerHTML = `<div class="cart-total"><strong>Total:</strong> $${total.toLocaleString()}</div><p>Tap circles to select items for checkout</p>`;
  };

  const openModal = (listingId) => {
    const listings = loadListings();
    const listing = listings.find((item) => item.id === listingId);
    if (!listing || !modalContent || !listingModal) return;

    modalContent.innerHTML = `
      <div class="modal-header">
        <h2 id="modalTitle">${escapeHtml(listing.title || `${listing.brand} ${listing.model}`)}</h2>
        <div class="modal-seller-preview">
          <p><strong>${escapeHtml(listing.sellerName || 'Seller')}</strong></p>
          <p class="seller-rating">⭐ ${Number(listing.rating || 0).toFixed(1)} (${listing.reviews || 0} reviews)</p>
          ${listing.isTrusted ? '<span class="trusted-badge">✓ Trusted seller</span>' : ''}
        </div>
      </div>
      <div class="modal-body">
        <img src="${listing.imageUrl}" alt="${escapeHtml(listing.title || 'Watch')}" class="modal-image" />
        <p class="eyebrow">${escapeHtml(listing.category || 'Listing')}</p>
        <p>${escapeHtml(listing.details || 'No description yet.')}</p>
        <div class="modal-specs">
          <div class="spec-row">
            <span>Brand</span>
            <strong>${escapeHtml(listing.brand || 'Unknown')}</strong>
          </div>
          <div class="spec-row">
            <span>Model</span>
            <strong>${escapeHtml(listing.model || 'Unknown')}</strong>
          </div>
          <div class="spec-row">
            <span>Condition</span>
            <strong>${escapeHtml(listing.condition || 'Excellent')}</strong>
          </div>
          <div class="spec-row">
            <span>Payment methods</span>
            <strong>${escapeHtml(listing.paymentMethods || 'Cash or transfer')}</strong>
          </div>
          ${listing.negotiable ? '<div class="spec-row"><span>Price</span><strong>$' + Number(listing.price || 0).toLocaleString() + ' (negotiable)</strong></div>' : '<div class="spec-row"><span>Price</span><strong>$' + Number(listing.price || 0).toLocaleString() + '</strong></div>'}
          <div class="spec-row">
            <span>Location</span>
            <strong>${escapeHtml(listing.location || 'Unknown')}</strong>
          </div>
        </div>
      </div>
      <div class="modal-seller-info">
        <h4>Seller info</h4>
        <p><strong>Contact:</strong> ${escapeHtml(listing.sellerPhone || 'Not provided')}</p>
        <p><strong>Location:</strong> ${escapeHtml(listing.location || 'Unknown')}</p>
      </div>
      <div class="modal-footer">
        <div class="action-row">
          <button type="button" class="btn btn-primary" data-action="add-to-cart" data-id="${listing.id}">🛒 Add to cart</button>
          <button type="button" class="btn btn-secondary" data-action="ask-availability" data-id="${listing.id}">💬 Ask availability</button>
        </div>
      </div>
      <div class="chat-list">
        ${(listing.chat || []).map((message) => `
          <div class="chat-bubble ${message.sender === 'seller' ? 'seller' : ''}">
            <strong>${message.sender === 'seller' ? 'Owner' : 'You'}:</strong> ${escapeHtml(message.text)}
            <div class="cart-summary">${escapeHtml(message.time || '')}</div>
          </div>
        `).join('')}
      </div>
      <form class="chat-form" data-chat-form="${listing.id}">
        <label>Send a message to ${escapeHtml(listing.sellerName || 'the seller')}</label>
        <textarea name="chatMessage" placeholder="Ask about condition, shipping, payment, or anything else..."></textarea>
        <div class="action-row">
          <button type="submit" class="btn btn-secondary">📤 Send message</button>
          <button type="button" class="btn btn-secondary" data-action="owner-reply" data-id="${listing.id}">Auto-reply</button>
        </div>
      </form>
      <div class="chat-form">
        <label>Make an offer</label>
        <div class="action-row">
          <input type="number" id="fairPriceInput_${listing.id}" placeholder="What's your fair offer?" class="offer-input" />
          <button type="button" class="btn btn-secondary" data-action="offer-price" data-id="${listing.id}">💰 Send offer</button>
        </div>
      </div>
      <div class="chat-form">
        <label>Seller tools (for testing)</label>
        <div class="action-row">
          <button type="button" class="btn btn-secondary small" data-action="seller-availability-yes" data-id="${listing.id}">✓ Yes, available</button>
          <button type="button" class="btn btn-secondary small" data-action="seller-availability-no" data-id="${listing.id}">✗ Not available</button>
          <button type="button" class="btn btn-primary small" data-action="seller-offer-accept" data-id="${listing.id}">✓ Accept offer</button>
          <button type="button" class="btn btn-secondary small" data-action="seller-offer-decline" data-id="${listing.id}">✗ Decline offer</button>
        </div>
      </div>
    `;

    listingModal.hidden = false;
  };

  const closeModal = () => {
    if (listingModal) listingModal.hidden = true;
  };

  const addToCart = (listingId) => {
    const listings = loadListings();
    const listing = listings.find((item) => item.id === listingId);
    if (!listing) return;

    const cart = loadCart();
    const exists = cart.some((item) => item.id === listingId);
    if (!exists) {
      cart.push({
        id: listing.id,
        title: listing.title || `${listing.brand} ${listing.model}`,
        price: listing.price,
        selected: false,
      });
      saveCart(cart);
      renderCart();
      if (checkoutMessage) checkoutMessage.textContent = 'Added to cart. Select the circle to add it to checkout.';
    }
  };

  const toggleCheckoutSelection = (listingId) => {
    const cart = loadCart();
    const updated = cart.map((item) => item.id === listingId ? { ...item, selected: !item.selected } : item);
    saveCart(updated);
    renderCart();
  };

  const submitChat = (listingId, messageText) => {
    if (!messageText.trim()) return;
    const listings = loadListings();
    const listingIndex = listings.findIndex((item) => item.id === listingId);
    if (listingIndex === -1) return;

    listings[listingIndex].chat = listings[listingIndex].chat || [];
    listings[listingIndex].chat.push({
      sender: 'buyer',
      text: messageText.trim(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    saveListings(listings);
    renderListings();
    openModal(listingId);
  };

  const ownerReply = (listingId) => {
    const listings = loadListings();
    const listingIndex = listings.findIndex((item) => item.id === listingId);
    if (listingIndex === -1) return;

    listings[listingIndex].chat = listings[listingIndex].chat || [];
    listings[listingIndex].chat.push({
      sender: 'seller',
      text: `Thanks for your interest in ${listings[listingIndex].title || 'this listing'}. I can share more details by phone.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    saveListings(listings);
    renderListings();
    openModal(listingId);
  };

  const askAvailability = (listingId) => {
    const listings = loadListings();
    const listingIndex = listings.findIndex((item) => item.id === listingId);
    if (listingIndex === -1) return;

    listings[listingIndex].chat = listings[listingIndex].chat || [];
    listings[listingIndex].chat.push({
      sender: 'buyer',
      text: 'Is this item still available?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    saveListings(listings);
    renderListings();
    openModal(listingId);
  };

  const offerPrice = (listingId) => {
    const input = document.getElementById(`fairPriceInput_${listingId}`);
    const offer = input?.value.trim();
    if (!offer) return;

    const listings = loadListings();
    const listingIndex = listings.findIndex((item) => item.id === listingId);
    if (listingIndex === -1) return;

    listings[listingIndex].chat = listings[listingIndex].chat || [];
    listings[listingIndex].chat.push({
      sender: 'buyer',
      text: `I would like to offer $${offer} for this item.`,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    saveListings(listings);
    renderListings();
    openModal(listingId);
  };

  const sellerAvailabilityDecision = (listingId, available) => {
    const listings = loadListings();
    const listingIndex = listings.findIndex((item) => item.id === listingId);
    if (listingIndex === -1) return;

    listings[listingIndex].chat = listings[listingIndex].chat || [];
    listings[listingIndex].chat.push({
      sender: 'seller',
      text: available ? 'Yes, it is available.' : 'No, sorry it is not available.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    saveListings(listings);
    renderListings();
    openModal(listingId);
  };

  const sellerOfferDecision = (listingId, accepted) => {
    const listings = loadListings();
    const listingIndex = listings.findIndex((item) => item.id === listingId);
    if (listingIndex === -1) return;

    listings[listingIndex].chat = listings[listingIndex].chat || [];
    listings[listingIndex].chat.push({
      sender: 'seller',
      text: accepted ? 'Yes, I accept that fair price offer.' : 'No, I decline that fair price offer.',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    });

    saveListings(listings);
    renderListings();
    openModal(listingId);
  };

  const unlockSite = (name) => {
    if (siteShell) {
      siteShell.classList.remove('is-locked');
    }
    if (signupOverlay) {
      signupOverlay.classList.add('is-hidden');
    }
    if (signupMessage && name) {
      signupMessage.textContent = `Welcome, ${name}.`;
    }
  };

  const lockSite = () => {
    if (siteShell) {
      siteShell.classList.add('is-locked');
    }
    if (signupOverlay) {
      signupOverlay.classList.remove('is-hidden');
    }
  };

  const savedSignup = localStorage.getItem(storageKey);
  if (savedSignup) {
    try {
      const parsed = JSON.parse(savedSignup);
      if (parsed?.name && parsed?.phone) {
        unlockSite(parsed.name);
      } else {
        lockSite();
      }
    } catch {
      lockSite();
    }
  } else {
    lockSite();
  }

  if (signupForm) {
    signupForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const name = signupName?.value.trim() || '';
      const phone = signupPhone?.value.trim() || '';

      if (!name || !phone) {
        if (signupMessage) {
          signupMessage.textContent = 'Please enter both your name and phone number.';
        }
        return;
      }

      localStorage.setItem(storageKey, JSON.stringify({ name, phone }));
      unlockSite(name);
    });
  }

  if (listingSearch) {
    listingSearch.addEventListener('input', (event) => {
      activeSearch = event.target.value.trim();
      renderListings();
    });
  }

  if (listingCategoryFilter) {
    listingCategoryFilter.addEventListener('change', (event) => {
      activeCategory = event.target.value;
      renderListings();
    });
  }

  if (listingSortFilter) {
    listingSortFilter.addEventListener('change', (event) => {
      activeSort = event.target.value;
      renderListings();
    });
  }

  if (clearFiltersBtn) {
    clearFiltersBtn.addEventListener('click', () => {
      activeSearch = '';
      activeCategory = '';
      if (listingSearch) listingSearch.value = '';
      if (listingCategoryFilter) listingCategoryFilter.value = '';
      renderListings();
    });
  }

  if (listingForm) {
    listingForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const data = new FormData(listingForm);
      const listing = {
        id: crypto.randomUUID(),
        title: data.get('title')?.toString().trim() || 'Untitled listing',
        brand: data.get('brand')?.toString().trim() || 'Unknown',
        model: data.get('model')?.toString().trim() || 'Unknown',
        category: data.get('category')?.toString().trim() || 'New',
        price: data.get('price')?.toString().trim() || '0',
        details: data.get('details')?.toString().trim() || '',
        sellerName: data.get('sellerName')?.toString().trim() || 'Owner',
        sellerPhone: data.get('sellerPhone')?.toString().trim() || 'Not provided',
        location: data.get('location')?.toString().trim() || 'Unknown',
        condition: data.get('condition')?.toString().trim() || 'Excellent',
        paymentMethods: data.get('paymentMethods')?.toString().trim() || 'Cash or transfer',
        negotiable: Boolean(data.get('negotiable')),
        isTrusted: false,
        rating: 5.0,
        reviews: 0,
        imageUrl: 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 200 200%22%3E%3Crect fill=%22%23d4b16e%22 width=%22200%22 height=%22200%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%2280%22 fill=%22none%22 stroke=%22%23f3d7aa%22 stroke-width=%228%22/%3E%3Crect x=%2295%22 y=%2250%22 width=%2210%22 height=%2240%22 fill=%22%232b241d%22/%3E%3Crect x=%2250%22 y=%2295%22 width=%22100%22 height=%2210%22 fill=%22%232b241d%22/%3E%3Ccircle cx=%22100%22 cy=%22100%22 r=%226%22 fill=%22%232b241d%22/%3E%3C/svg%3E',
        createdAt: Date.now(),
        chat: [],
      };

      const listings = loadListings();
      listings.unshift(listing);
      saveListings(listings);
      renderListings();
      listingForm.reset();
      if (listingFormMessage) listingFormMessage.textContent = '✓ Listing published! Buyers can see it now. New inquiries will appear here.';
    });
  }

  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.getAttribute('data-action');
    const listingId = target.getAttribute('data-id');

    if (action === 'view' && listingId) {
      openModal(listingId);
    } else if (action === 'add-to-cart' && listingId) {
      addToCart(listingId);
    } else if (action === 'toggle-checkout' && listingId) {
      toggleCheckoutSelection(listingId);
    } else if (action === 'owner-reply' && listingId) {
      ownerReply(listingId);
    } else if (action === 'ask-availability' && listingId) {
      askAvailability(listingId);
    } else if (action === 'offer-price' && listingId) {
      offerPrice(listingId);
    } else if (action === 'seller-availability-yes' && listingId) {
      sellerAvailabilityDecision(listingId, true);
    } else if (action === 'seller-availability-no' && listingId) {
      sellerAvailabilityDecision(listingId, false);
    } else if (action === 'seller-offer-accept' && listingId) {
      sellerOfferDecision(listingId, true);
    } else if (action === 'seller-offer-decline' && listingId) {
      sellerOfferDecision(listingId, false);
    }
  });

  document.addEventListener('submit', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;
    const chatForm = target.closest('[data-chat-form]');
    if (!chatForm) return;
    event.preventDefault();
    const listingId = chatForm.getAttribute('data-chat-form');
    const textarea = chatForm.querySelector('textarea[name="chatMessage"]');
    if (listingId && textarea instanceof HTMLTextAreaElement) {
      submitChat(listingId, textarea.value);
    }
  });

  if (closeModalBtn) {
    closeModalBtn.addEventListener('click', closeModal);
  }

  if (listingModal) {
    listingModal.addEventListener('click', (event) => {
      if (event.target === listingModal) closeModal();
    });
  }

  if (checkoutBtn) {
    checkoutBtn.addEventListener('click', () => {
      const cart = loadCart();
      const selected = cart.filter((item) => item.selected);
      if (!selected.length) {
        if (checkoutMessage) checkoutMessage.textContent = 'Pick a circle next to an item to add it to checkout.';
        return;
      }
      if (checkoutMessage) checkoutMessage.textContent = `Checkout requested for ${selected.length} item${selected.length > 1 ? 's' : ''}.`;
    });
  }

  // ===== ADMIN PANEL FUNCTIONS =====

  const hashPassword = (password) => btoa(password); // Simple base64 encoding (not cryptographically secure, but sufficient for this use case)
  const verifyPassword = (password, hash) => hashPassword(password) === hash;

  const showAdminOverlay = (isFirstTime = false) => {
    if (adminOverlay) {
      adminOverlay.hidden = false;
      if (isFirstTime) {
        adminCardTitle.textContent = '🔐 Set your admin password';
        adminCardDesc.textContent = 'Choose a secure password to protect your admin access.';
        adminSubmitBtn.textContent = 'Set password';
        adminPassword.placeholder = 'Create admin password';
      } else {
        adminCardTitle.textContent = '🔓 Admin Login';
        adminCardDesc.textContent = 'Enter your admin password to access controls.';
        adminSubmitBtn.textContent = 'Login';
        adminPassword.placeholder = 'Admin password';
      }
      adminPassword.focus();
    }
  };

  const hideAdminOverlay = () => {
    if (adminOverlay) adminOverlay.hidden = true;
    if (adminPassword) adminPassword.value = '';
    if (adminMessage) adminMessage.textContent = '';
  };

  const logoutAdmin = () => {
    isAdminLoggedIn = false;
    if (adminToggleBtn) adminToggleBtn.hidden = true;
    if (adminPanel) adminPanel.hidden = true;
  };

  const loginAdmin = () => {
    isAdminLoggedIn = true;
    hideAdminOverlay();
    if (adminToggleBtn) adminToggleBtn.hidden = false;
    renderAdminListings();
  };

  const renderAdminListings = () => {
    const listings = loadListings();
    const adminListingsList = document.getElementById('adminListingsList');
    if (!adminListingsList) return;

    adminListingsList.innerHTML = listings.map((listing) => `
      <div class="admin-listing-item">
        <div>
          <p class="admin-listing-title">${escapeHtml(listing.title || 'Untitled')}</p>
          <p class="admin-listing-meta">By ${escapeHtml(listing.sellerName || 'Seller')} • ${escapeHtml(listing.category || 'Category')}</p>
          <p class="admin-listing-price">$${Number(listing.price || 0).toLocaleString()}</p>
        </div>
        <div class="admin-listing-actions">
          <button type="button" class="admin-btn-small" data-action="admin-edit" data-id="${listing.id}">Edit</button>
          <button type="button" class="admin-btn-small" data-action="admin-delete" data-id="${listing.id}" style="color: #ffb3b3;">Delete</button>
        </div>
      </div>
    `).join('');
  };

  const loadSiteSettings = () => {
    const settings = loadData(siteSettingsKey, {
      title: 'Watch House Lebanon',
      description: 'Discover premium new, used, and vintage watches in Lebanon.',
      marketplaceHeading: 'Discover watches. Message sellers. Make offers. Buy with confidence.',
    });

    const siteTitle = document.getElementById('siteTitle');
    const siteDescription = document.getElementById('siteDescription');
    const marketplaceHeading = document.getElementById('marketplaceHeading');

    if (siteTitle) siteTitle.value = settings.title || '';
    if (siteDescription) siteDescription.value = settings.description || '';
    if (marketplaceHeading) marketplaceHeading.value = settings.marketplaceHeading || '';
  };

  const checkAdminStatus = () => {
    const hasPassword = localStorage.getItem(adminStorageKey);
    if (!hasPassword) {
      showAdminOverlay(true);
    }
  };

  // Admin form submission
  if (adminForm) {
    adminForm.addEventListener('submit', (event) => {
      event.preventDefault();
      const password = adminPassword.value.trim();

      if (!password) {
        if (adminMessage) adminMessage.textContent = '❌ Please enter a password.';
        return;
      }

      const hasPassword = localStorage.getItem(adminStorageKey);

      if (!hasPassword) {
        // First time: set password
        if (password.length < 6) {
          if (adminMessage) adminMessage.textContent = '❌ Password must be at least 6 characters.';
          return;
        }
        localStorage.setItem(adminStorageKey, hashPassword(password));
        if (adminMessage) adminMessage.textContent = '✓ Password set! You\'re now logged in as admin.';
        
          loginAdmin();
        
      } else {
        // Subsequent logins: verify password
        if (verifyPassword(password, localStorage.getItem(adminStorageKey))) {
          if (adminMessage) adminMessage.textContent = '✓ Welcome back, admin!';
          
            loginAdmin();
          
        } else {
          if (adminMessage) adminMessage.textContent = '❌ Incorrect password. Try again.';
          if (adminPassword) adminPassword.value = '';
        }
      }
    });
  }

  // Admin toggle button
  if (adminToggleBtn) {
    adminToggleBtn.addEventListener('click', () => {
      if (isAdminLoggedIn) {
        if (adminPanel) adminPanel.hidden = !adminPanel.hidden;
      } else {
        showAdminOverlay();
      }
    });
  }

  // Close admin panel
  if (closeAdminBtn) {
    closeAdminBtn.addEventListener('click', () => {
      if (adminPanel) adminPanel.hidden = true;
    });
  }

  // Admin tab switching
  adminTabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabName = btn.getAttribute('data-tab');

      // Remove active class from all buttons
      adminTabBtns.forEach((b) => b.classList.remove('active'));
      // Add active class to clicked button
      btn.classList.add('active');

      // Hide all tab contents
      adminTabContents.forEach((content) => {
        content.hidden = true;
      });

      // Show selected tab content
      if (tabName === 'logout') {
        logoutAdmin();
        return;
      }

      const selectedContent = Array.from(adminTabContents).find((content) => content.getAttribute('data-content') === tabName);
      if (selectedContent) {
        selectedContent.hidden = false;
        if (tabName === 'settings') {
          loadSiteSettings();
        }
      }
    });
  });

  // Save site settings
  if (saveSiteSettingsBtn) {
    saveSiteSettingsBtn.addEventListener('click', () => {
      const siteTitle = document.getElementById('siteTitle');
      const siteDescription = document.getElementById('siteDescription');
      const marketplaceHeading = document.getElementById('marketplaceHeading');

      const settings = {
        title: siteTitle?.value.trim() || 'Watch House Lebanon',
        description: siteDescription?.value.trim() || '',
        marketplaceHeading: marketplaceHeading?.value.trim() || '',
      };

      saveData(siteSettingsKey, settings);
      if (settingsMessage) settingsMessage.textContent = '✓ Settings saved successfully!';
      setTimeout(() => {
        if (settingsMessage) settingsMessage.textContent = '';
      }, 3000);
    });
  }

  // Admin action handlers
  document.addEventListener('click', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) return;

    const action = target.getAttribute('data-action');
    const listingId = target.getAttribute('data-id');

    if (action === 'admin-delete' && listingId) {
      if (confirm('Are you sure you want to delete this listing?')) {
        const listings = loadListings();
        const filtered = listings.filter((item) => item.id !== listingId);
        saveListings(filtered);
        renderListings();
        renderAdminListings();
        alert('Listing deleted.');
      }
    } else if (action === 'admin-edit' && listingId) {
      alert('Edit functionality coming soon. For now, delete and re-add the listing with updated info.');
    }
  });

  seedListings();
  checkAdminStatus(); // Check if admin needs to set password
  renderListings();
  renderCart();
});
