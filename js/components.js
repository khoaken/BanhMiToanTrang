/**
 * Các hàm render thành phần giao diện từ dữ liệu tách biệt.
 */

import { formatVnd } from '../data/menu.js';

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function renderMenuBoard(container, items) {
  container.innerHTML = items
    .map(
      (item) => `
      <div class="board-row">
        <span class="board-item-name">${escapeHtml(item.shortName || item.name)}</span>
        <span class="board-dots" aria-hidden="true"></span>
        <span class="board-item-price">${formatVnd(item.price)}</span>
      </div>
    `
    )
    .join('');
}

export function renderCategoryFilters(container, categories, activeId, items) {
  container.innerHTML = categories
    .map((cat) => {
      const count =
        cat.id === 'all'
          ? items.length
          : items.filter((item) => item.category === cat.id).length;
      const isActive = cat.id === activeId;
      return `
        <button
          type="button"
          role="tab"
          aria-selected="${isActive}"
          class="filter-btn${isActive ? ' is-active' : ''}"
          data-category="${escapeHtml(cat.id)}"
        >
          ${escapeHtml(cat.label)} (${count})
        </button>
      `;
    })
    .join('');
}

export function renderMenuCards(container, items, cart) {
  container.innerHTML = items
    .map((item) => {
      const qty = cart.get(item.id) || 0;
      const addLabel = qty > 0 ? `Đã chọn (${qty}) • +1` : '+ Thêm vào phiếu';
      return `
        <article class="product-card">
          <div class="product-media">
            <button
              type="button"
              class="product-img-btn"
              data-lightbox-src="${escapeHtml(item.image)}"
              data-lightbox-caption="${escapeHtml(item.name)}"
              data-lightbox-price="${formatVnd(item.price)}"
              aria-label="Xem ảnh lớn ${escapeHtml(item.name)}"
            >
              <img
                src="${escapeHtml(item.image)}"
                alt="${escapeHtml(item.name)} — ${formatVnd(item.price)}"
                style="object-position: ${escapeHtml(item.cropPosition || '50% 65%')}"
                loading="lazy"
                width="864"
                height="1184"
              />
            </button>
            ${item.tag ? `<span class="product-tag">${escapeHtml(item.tag)}</span>` : ''}
          </div>
          <div class="product-body">
            <div class="product-head">
              <h3 class="product-name">${escapeHtml(item.name)}</h3>
              <span class="product-price">${formatVnd(item.price)}</span>
            </div>
            <p class="product-note">${escapeHtml(item.note)}</p>
            <div class="product-actions">
              <button
                type="button"
                class="btn-add-order${qty > 0 ? ' has-qty' : ''}"
                data-add-item="${escapeHtml(item.id)}"
              >
                ${addLabel}
              </button>
              <button
                type="button"
                class="btn-zoom"
                data-lightbox-src="${escapeHtml(item.image)}"
                data-lightbox-caption="${escapeHtml(item.name)}"
                data-lightbox-price="${formatVnd(item.price)}"
              >
                Xem ảnh
              </button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

export function renderGallery(container, galleryItems) {
  container.innerHTML = galleryItems
    .map(
      (item) => `
      <figure
        class="gallery-card"
        data-span="${escapeHtml(item.span)}"
        tabindex="0"
        role="button"
        aria-label="Phóng to ${escapeHtml(item.title)}"
        data-lightbox-src="${escapeHtml(item.image)}"
        data-lightbox-caption="${escapeHtml(item.title)}"
        data-lightbox-price=""
      >
        <div class="gallery-thumb">
          <img
            src="${escapeHtml(item.image)}"
            alt="${escapeHtml(item.title)}"
            style="object-position: ${escapeHtml(item.cropPosition || '50% 70%')}"
            loading="lazy"
            width="864"
            height="1184"
          />
        </div>
        <figcaption class="gallery-meta">
          <span class="gallery-fig">${escapeHtml(item.figure)}</span>
          <div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.subtitle)}</p>
          </div>
        </figcaption>
      </figure>
    `
    )
    .join('');
}

export function renderContactSection(detailsContainer, mapContainer, directChannelsContainer, footerContactContainer, config) {
  const phones = Array.isArray(config.phones) ? config.phones.filter((p) => p && p.raw) : [];
  const primaryPhone = phones[0] || null;

  const infoRows = [];
  if (config.address) {
    infoRows.push({ label: 'Địa chỉ tiệm', html: escapeHtml(config.address) });
  }
  if (config.openingHours) {
    infoRows.push({ label: 'Giờ hoạt động', html: escapeHtml(config.openingHours) });
  }
  if (phones.length > 0) {
    const phoneLinks = phones
      .map(
        (p) =>
          `<a href="tel:${escapeHtml(p.raw)}" class="contact-phone-link">${escapeHtml(p.display || p.raw)}</a>`
      )
      .join(' &nbsp;/&nbsp; ');
    infoRows.push({ label: 'Điện thoại đặt bánh', html: phoneLinks });
  }

  const channelButtons = [];
  if (primaryPhone) {
    channelButtons.push(
      `<a href="tel:${escapeHtml(primaryPhone.raw)}" class="btn btn-primary">Gọi ${escapeHtml(primaryPhone.display || primaryPhone.raw)}</a>`
    );
  }
  if (config.zaloUrl) {
    channelButtons.push(
      `<a href="${escapeHtml(config.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sage-sm">Nhắn Zalo</a>`
    );
  }
  if (config.facebookUrl) {
    channelButtons.push(
      `<a href="${escapeHtml(config.facebookUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline-sm">Facebook</a>`
    );
  }
  if (config.googleMapsLinkUrl) {
    channelButtons.push(
      `<a href="${escapeHtml(config.googleMapsLinkUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-ghost-sm">Chỉ đường Maps</a>`
    );
  }

  if (infoRows.length > 0 || channelButtons.length > 0) {
    detailsContainer.innerHTML = `
      ${
        infoRows.length > 0
          ? `<ul class="contact-list">${infoRows
              .map(
                (row) => `
              <li>
                <span class="contact-label">${escapeHtml(row.label)}</span>
                <span class="contact-value">${row.html}</span>
              </li>`
              )
              .join('')}</ul>`
          : ''
      }
      ${channelButtons.length > 0 ? `<div class="contact-channels">${channelButtons.join('')}</div>` : ''}
    `;
  } else {
    detailsContainer.innerHTML = `
      <p class="contact-notice">
        <strong>Thông tin địa chỉ, hotline, Zalo &amp; Facebook đang chờ cập nhật.</strong><br />
        Chủ tiệm chỉ cần điền thông tin thực tế vào tệp <code>data/siteConfig.js</code> — các nút gọi điện trực tiếp,
        liên hệ Zalo, trang Facebook và bản đồ Google Maps sẽ tự động hiển thị tại đây.
      </p>
    `;
  }

  if (config.googleMapsEmbedUrl) {
    mapContainer.hidden = false;
    mapContainer.innerHTML = `
      <iframe
        src="${escapeHtml(config.googleMapsEmbedUrl)}"
        title="Bản đồ vị trí Bánh Mì Toàn Trang"
        loading="lazy"
        referrerpolicy="no-referrer-when-downgrade"
      ></iframe>
    `;
  } else {
    mapContainer.hidden = true;
    mapContainer.innerHTML = '';
  }

  // Direct order channels under the order slip
  const slipChannels = [];
  if (primaryPhone) {
    slipChannels.push(
      `<a href="tel:${escapeHtml(primaryPhone.raw)}" class="btn btn-outline-sm">Gọi ${escapeHtml(primaryPhone.display || primaryPhone.raw)}</a>`
    );
  }
  if (config.zaloUrl) {
    slipChannels.push(
      `<a href="${escapeHtml(config.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sage-sm">Gửi đơn qua Zalo</a>`
    );
  }

  if (slipChannels.length > 0) {
    directChannelsContainer.hidden = false;
    directChannelsContainer.innerHTML = slipChannels.join('');
  } else {
    directChannelsContainer.hidden = true;
  }

  // Footer contact summary
  const footerLines = [];
  if (config.address) footerLines.push(`<span>${escapeHtml(config.address)}</span>`);
  if (config.openingHours) footerLines.push(`<span>${escapeHtml(config.openingHours)}</span>`);
  if (phones.length > 0) {
    const phoneHtml = phones
      .map((p) => `<a href="tel:${escapeHtml(p.raw)}">${escapeHtml(p.display || p.raw)}</a>`)
      .join(' / ');
    footerLines.push(`<span>Hotline: ${phoneHtml}</span>`);
  }
  if (config.zaloUrl) {
    footerLines.push(`<a href="${escapeHtml(config.zaloUrl)}" target="_blank" rel="noopener noreferrer">Zalo đặt hàng</a>`);
  }
  if (config.facebookUrl) {
    footerLines.push(`<a href="${escapeHtml(config.facebookUrl)}" target="_blank" rel="noopener noreferrer">Fanpage Facebook</a>`);
  }

  footerContactContainer.innerHTML =
    footerLines.length > 0
      ? footerLines.join('')
      : `<span>Sử dụng <a href="#lien-he">Phiếu đặt bánh nhanh</a> để lập danh sách món.</span>
         <span>Thông tin địa chỉ &amp; hotline sẽ hiển thị khi cập nhật <code>siteConfig.js</code>.</span>`;
}

export function renderMobileQuickBar(container, config) {
  const phones = Array.isArray(config.phones) ? config.phones.filter((p) => p && p.raw) : [];
  const primaryPhone = phones[0] || null;
  const actions = [];

  if (primaryPhone) {
    actions.push(`
      <a href="tel:${escapeHtml(primaryPhone.raw)}" class="quick-bar-btn quick-bar-call">
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M4.5 3.5h3l1.3 3.4-1.8 1.4a10.2 10.2 0 0 0 4.7 4.7l1.4-1.8 3.4 1.3v3a1.5 1.5 0 0 1-1.6 1.5C8.5 16.6 3.4 11.5 3 5.1A1.5 1.5 0 0 1 4.5 3.5Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
        <span>Gọi ${escapeHtml(primaryPhone.display || primaryPhone.raw)}</span>
      </a>
    `);
  }

  if (config.zaloUrl) {
    actions.push(`
      <a href="${escapeHtml(config.zaloUrl)}" target="_blank" rel="noopener noreferrer" class="quick-bar-btn quick-bar-zalo">
        <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true">
          <path d="M10 3.2c-4 0-7.2 2.7-7.2 6.1 0 1.9 1 3.6 2.6 4.7l-.7 2.8 3-1.5c.7.2 1.5.3 2.3.3 4 0 7.2-2.7 7.2-6.3S14 3.2 10 3.2Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
        </svg>
        <span>Nhắn Zalo</span>
      </a>
    `);
  }

  if (actions.length > 0) {
    container.innerHTML = actions.join('');
    container.hidden = false;
  } else {
    container.hidden = true;
  }
}

export function renderOrderSlip(container, itemsById, cart) {
  if (cart.size === 0) {
    container.innerHTML = `
      <p class="slip-empty">
        Chưa có món nào trong phiếu. Hãy chọn món từ thực đơn hoặc mục chọn nhanh phía trên.
      </p>
    `;
    return;
  }

  const rows = [];
  for (const [id, qty] of cart.entries()) {
    const item = itemsById.get(id);
    if (!item || qty <= 0) continue;
    rows.push(`
      <div class="slip-row">
        <div>
          <span class="slip-row-name">${escapeHtml(item.name)}</span>
          <span class="slip-row-unit">${formatVnd(item.price)} / ${escapeHtml(item.unit)}</span>
        </div>
        <div class="qty-stepper" aria-label="Số lượng ${escapeHtml(item.name)}">
          <button type="button" class="qty-btn" data-qty-dec="${escapeHtml(id)}" aria-label="Giảm 1">&minus;</button>
          <span class="qty-val">${qty}</span>
          <button type="button" class="qty-btn" data-qty-inc="${escapeHtml(id)}" aria-label="Tăng 1">+</button>
        </div>
        <span class="slip-row-subtotal">${formatVnd(item.price * qty)}</span>
      </div>
    `);
  }

  container.innerHTML = rows.join('');
}
