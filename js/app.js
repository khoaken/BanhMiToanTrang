/**
 * Điểm khởi chạy chính cho landing page Bánh Mì Toàn Trang.
 */

import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MENU_POSTER,
  GALLERY_ITEMS,
  formatVnd,
} from '../data/menu.js';
import { SITE_CONFIG } from '../data/siteConfig.js';
import {
  renderMenuBoard,
  renderCategoryFilters,
  renderMenuCards,
  renderGallery,
  renderContactSection,
  renderMobileQuickBar,
  renderOrderSlip,
} from './components.js';

const itemsById = new Map(MENU_ITEMS.map((item) => [item.id, item]));
const cart = new Map();
let activeCategory = 'all';
let toastTimer = null;

// DOM references
const els = {
  mobileToggle: document.getElementById('mobile-menu-toggle'),
  mobileNav: document.getElementById('mobile-nav'),
  navOrderCount: document.getElementById('nav-order-count'),
  menuBoardList: document.getElementById('menu-board-list'),
  menuFilters: document.getElementById('menu-filters'),
  menuCardsGrid: document.getElementById('menu-cards-grid'),
  openMenuPoster: document.getElementById('open-menu-poster'),
  galleryGrid: document.getElementById('gallery-grid'),
  contactDetails: document.getElementById('contact-details-container'),
  contactMap: document.getElementById('contact-map-container'),
  slipDirectChannels: document.getElementById('slip-direct-channels'),
  footerContact: document.getElementById('footer-contact-info'),
  quickAddSelect: document.getElementById('quick-add-select'),
  quickAddBtn: document.getElementById('quick-add-btn'),
  orderSlipItems: document.getElementById('order-slip-items'),
  orderTotalQty: document.getElementById('order-total-qty'),
  orderTotalPrice: document.getElementById('order-total-price'),
  orderCustomer: document.getElementById('order-customer'),
  orderNote: document.getElementById('order-note'),
  copyOrderBtn: document.getElementById('copy-order-btn'),
  clearOrderBtn: document.getElementById('clear-order-btn'),
  lightbox: document.getElementById('lightbox'),
  lightboxImg: document.getElementById('lightbox-img'),
  lightboxCaption: document.getElementById('lightbox-caption'),
  lightboxPrice: document.getElementById('lightbox-price'),
  lightboxClose: document.getElementById('lightbox-close'),
  mobileQuickBar: document.getElementById('mobile-quick-bar'),
  toast: document.getElementById('toast'),
  currentYear: document.getElementById('current-year'),
};

function showToast(message) {
  els.toast.textContent = message;
  els.toast.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.hidden = true;
  }, 2600);
}

function getFilteredItems() {
  if (activeCategory === 'all') return MENU_ITEMS;
  return MENU_ITEMS.filter((item) => item.category === activeCategory);
}

function syncOrderUI() {
  renderOrderSlip(els.orderSlipItems, itemsById, cart);
  renderMenuCards(els.menuCardsGrid, getFilteredItems(), cart);

  let totalQty = 0;
  let totalPrice = 0;
  for (const [id, qty] of cart.entries()) {
    const item = itemsById.get(id);
    if (!item) continue;
    totalQty += qty;
    totalPrice += item.price * qty;
  }

  els.orderTotalQty.textContent = String(totalQty);
  els.orderTotalPrice.textContent = formatVnd(totalPrice);
  els.copyOrderBtn.disabled = totalQty === 0;
  els.clearOrderBtn.disabled = totalQty === 0;

  if (totalQty > 0) {
    els.navOrderCount.textContent = String(totalQty);
    els.navOrderCount.hidden = false;
  } else {
    els.navOrderCount.hidden = true;
  }
}

function addItemToCart(id, silent = false) {
  const item = itemsById.get(id);
  if (!item) return;
  cart.set(id, (cart.get(id) || 0) + 1);
  syncOrderUI();
  if (!silent) {
    showToast(`Đã thêm ${item.name} vào phiếu đặt bánh`);
  }
}

function updateItemQty(id, delta) {
  const current = cart.get(id) || 0;
  const next = current + delta;
  if (next <= 0) {
    cart.delete(id);
  } else {
    cart.set(id, next);
  }
  syncOrderUI();
}

function buildOrderText() {
  const lines = [`PHIẾU ĐẶT BÁNH — ${SITE_CONFIG.brandName.toUpperCase()}`, '------------------------'];
  let total = 0;

  for (const [id, qty] of cart.entries()) {
    const item = itemsById.get(id);
    if (!item) continue;
    const sub = item.price * qty;
    total += sub;
    lines.push(`• ${item.name} x ${qty} (${item.unit}) = ${formatVnd(sub)}`);
  }

  lines.push('------------------------');
  lines.push(`Tổng cộng: ${formatVnd(total)}`);

  const customer = els.orderCustomer.value.trim();
  const note = els.orderNote.value.trim();
  if (customer) lines.push(`Người đặt: ${customer}`);
  if (note) lines.push(`Ghi chú: ${note}`);

  return lines.join('\n');
}

async function copyOrderToClipboard() {
  if (cart.size === 0) return;
  const text = buildOrderText();

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    showToast('Đã sao chép phiếu đặt bánh — bạn có thể dán gửi cho tiệm!');
  } catch {
    showToast('Không thể sao chép tự động, vui lòng thử lại.');
  }
}

function openLightbox(src, caption, price) {
  els.lightboxImg.src = src;
  els.lightboxImg.alt = caption || 'Hình ảnh sản phẩm Bánh Mì Toàn Trang';
  els.lightboxCaption.textContent = caption || '';
  els.lightboxPrice.textContent = price || '';
  els.lightbox.hidden = false;
  document.body.style.overflow = 'hidden';
  els.lightboxClose.focus();
}

function closeLightbox() {
  if (els.lightbox.hidden) return;
  els.lightbox.hidden = true;
  els.lightboxImg.src = '';
  document.body.style.overflow = '';
}

function initQuickAddSelect() {
  els.quickAddSelect.innerHTML = MENU_ITEMS.map(
    (item) => `<option value="${item.id}">${item.name} — ${formatVnd(item.price)}</option>`
  ).join('');
}

function initScrollReveal() {
  const targets = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.05, rootMargin: '0px 0px 40px 0px' }
  );

  targets.forEach((el) => observer.observe(el));
}

function bindEvents() {
  // Mobile menu toggle
  els.mobileToggle.addEventListener('click', () => {
    const isOpen = !els.mobileNav.hidden;
    els.mobileNav.hidden = isOpen;
    els.mobileToggle.setAttribute('aria-expanded', String(!isOpen));
  });

  els.mobileNav.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      els.mobileNav.hidden = true;
      els.mobileToggle.setAttribute('aria-expanded', 'false');
    }
  });

  // Category filter tabs
  els.menuFilters.addEventListener('click', (event) => {
    const btn = event.target.closest('[data-category]');
    if (!btn) return;
    activeCategory = btn.dataset.category;
    renderCategoryFilters(els.menuFilters, MENU_CATEGORIES, activeCategory, MENU_ITEMS);
    renderMenuCards(els.menuCardsGrid, getFilteredItems(), cart);
  });

  // Add item or open lightbox from menu cards
  els.menuCardsGrid.addEventListener('click', (event) => {
    const addBtn = event.target.closest('[data-add-item]');
    if (addBtn) {
      addItemToCart(addBtn.dataset.addItem);
      return;
    }

    const lbTrigger = event.target.closest('[data-lightbox-src]');
    if (lbTrigger) {
      openLightbox(
        lbTrigger.dataset.lightboxSrc,
        lbTrigger.dataset.lightboxCaption,
        lbTrigger.dataset.lightboxPrice
      );
    }
  });

  // Open original MenuTong.jpg poster
  els.openMenuPoster.addEventListener('click', () => {
    openLightbox(MENU_POSTER.src, MENU_POSTER.caption, '');
  });

  // Gallery lightbox (click & keyboard)
  els.galleryGrid.addEventListener('click', (event) => {
    const card = event.target.closest('[data-lightbox-src]');
    if (!card) return;
    openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCaption, '');
  });

  els.galleryGrid.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter' && event.key !== ' ') return;
    const card = event.target.closest('[data-lightbox-src]');
    if (!card) return;
    event.preventDefault();
    openLightbox(card.dataset.lightboxSrc, card.dataset.lightboxCaption, '');
  });

  // Quick-add from order slip
  els.quickAddBtn.addEventListener('click', () => {
    addItemToCart(els.quickAddSelect.value);
  });

  // Order slip quantity stepper
  els.orderSlipItems.addEventListener('click', (event) => {
    const decBtn = event.target.closest('[data-qty-dec]');
    if (decBtn) {
      updateItemQty(decBtn.dataset.qtyDec, -1);
      return;
    }
    const incBtn = event.target.closest('[data-qty-inc]');
    if (incBtn) {
      updateItemQty(incBtn.dataset.qtyInc, 1);
    }
  });

  // Copy & Clear order slip
  els.copyOrderBtn.addEventListener('click', copyOrderToClipboard);
  els.clearOrderBtn.addEventListener('click', () => {
    cart.clear();
    els.orderCustomer.value = '';
    els.orderNote.value = '';
    syncOrderUI();
    showToast('Đã xóa phiếu đặt bánh');
  });

  // Lightbox close handlers
  els.lightboxClose.addEventListener('click', closeLightbox);
  els.lightbox.addEventListener('click', (event) => {
    if (event.target.hasAttribute('data-close-lightbox')) {
      closeLightbox();
    }
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeLightbox();
  });
}

function init() {
  els.currentYear.textContent = String(new Date().getFullYear());
  renderMenuBoard(els.menuBoardList, MENU_ITEMS);
  renderCategoryFilters(els.menuFilters, MENU_CATEGORIES, activeCategory, MENU_ITEMS);
  renderGallery(els.galleryGrid, GALLERY_ITEMS);
  renderContactSection(
    els.contactDetails,
    els.contactMap,
    els.slipDirectChannels,
    els.footerContact,
    SITE_CONFIG
  );
  renderMobileQuickBar(els.mobileQuickBar, SITE_CONFIG);
  initQuickAddSelect();
  syncOrderUI();
  bindEvents();
  initScrollReveal();
}

init();
