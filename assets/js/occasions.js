/* Renders family invitation details, removes stock collage, and renders multi-day celebrations gallery. */
(() => {
  const esc = (str = '') =>
    String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

  const PIN_SVG =
    '<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>';

  const CAL_SVG =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>';

  function getAllCalendarEvents(cfg) {
    const occ = cfg?.occasions;
    if (!occ?.days?.length) return [];
    const isReceptionOnly = document.body?.dataset?.inviteMode === 'reception';
    const days = isReceptionOnly ? occ.days.filter((d) => d.id === 'day-3') : occ.days;
    const list = [];
    days.forEach((day) => {
      day.events.forEach((ev) => {
        list.push({
          title: `Parth & Shivangi — ${ev.title}`,
          start: ev.startIso,
          end: ev.endIso,
          location: ev.venue || day.venue,
          details: `${ev.title} (${ev.time}) at ${ev.venue || day.venue}. Celebrating Parth & Shivangi.`
        });
      });
    });
    return list;
  }

  function applyReceptionOnlyPruning() {
    if (document.body?.dataset?.inviteMode !== 'reception') return;
    document.querySelector('.rs-hero')?.remove();
    document.querySelector('#rsScratch')?.closest('section')?.remove();
    document.querySelector('#countdown')?.closest('section')?.remove();
    document.querySelector('.rs-dua')?.closest('section')?.remove();
    document.querySelector('img[src*="venue"]')?.closest('section')?.remove();
  }

  function removeStockCollage() {
    const collageImg = document.querySelector('img[src*="collage-"]');
    const collageSec = collageImg?.closest('section');
    if (collageSec) collageSec.remove();
  }

  function removeDressCodeSection(cfg) {
    const heading = (cfg?.dressCode?.heading || 'Attire').trim().toLowerCase();
    document.querySelectorAll('.t049 section').forEach((sec) => {
      const hasSwatch = sec.querySelector('span > i[style*="background-color"]');
      const title = sec.querySelector('p')?.textContent?.trim().toLowerCase();
      if (hasSwatch && title === heading) {
        sec.remove();
      }
    });
  }

  function removeRsvpAndClosingSections(cfg) {
    const rsvpSec = document.querySelector('#rsvpBox, #rsvpForm')?.closest('section');
    if (rsvpSec && !rsvpSec.dataset.rsvpContactMounted) {
      const rc = cfg?.rsvpContact;
      if (rc?.contacts?.length) {
        rsvpSec.dataset.rsvpContactMounted = '1';
        rsvpSec.className = 'rsvp-contact-section v3-section v3-entered';
        rsvpSec.style.setProperty('--rsvp-bg', `url('${rc.bgImage || './assets/images/rsvp-bg-v2.webp'}')`);
        const rows = rc.contacts
          .map(
            (c) => `
            <div class="rsvp-contact-row">
              <span class="rsvp-contact-name">${esc(c.name)}</span>
              <a class="rsvp-contact-pill" href="tel:${esc(c.phone)}">
                <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
                <span>${esc(c.displayPhone || c.phone)}</span>
              </a>
            </div>`
          )
          .join('');

        rsvpSec.innerHTML = `
          <div class="rsvp-contact-inner">
            <p class="rsvp-contact-quote">${esc(rc.quote).replace(/\n/g, '<br />')}</p>
            <div class="rsvp-contact-rule" aria-hidden="true"><span></span><i>&#10022;</i><span></span></div>
            <div class="rsvp-contact-box">
              <p class="rsvp-contact-heading">${esc(rc.heading || 'R S V P')}</p>
              <div class="rsvp-contact-subrule" aria-hidden="true"><span></span><i>&#10022;</i><span></span></div>
              <div class="rsvp-contact-list">${rows}</div>
            </div>
          </div>
        `;
      } else {
        rsvpSec.remove();
      }
    }
    document.querySelector('#closing, .rs-closing')?.closest('section')?.remove();
  }

  function renderJourneyCard() {
    return `
      <div class="occ-journey" aria-label="Journey from Udaipur to Ahmedabad">
        <div class="occ-journey__card">
          <span class="occ-card__lace occ-card__lace--left" aria-hidden="true"></span>
          <span class="occ-card__lace occ-card__lace--right" aria-hidden="true"></span>
          <div class="occ-journey__inner">
            <p class="occ-journey__eyebrow">20th January 2027 · Next Stop</p>
            <p class="occ-journey__city">Udaipur</p>
            <div class="occ-journey__track" aria-hidden="true">
              <span class="occ-journey__line"></span>
              <span class="occ-journey__plane">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
                </svg>
              </span>
            </div>
            <p class="occ-journey__city">Ahmedabad</p>
          </div>
        </div>
      </div>
    `;
  }

  function enhanceInvitationSection(cfg) {
    const invSec = document.querySelector('.rs-monogram')?.closest('section');
    if (!invSec || invSec.dataset.invEnhanced === '1') return;
    invSec.dataset.invEnhanced = '1';

    const inv = cfg?.invitation || {};
    const monoParts = String(cfg?.monogram || 'P & S').split('&');
    const firstInitial = esc((monoParts[0] || 'P').trim());
    const secondInitial = esc((monoParts[1] || 'S').trim());

    const groomDetails = (inv.groomDetails || [])
      .map((line) => `<p class="inv-lineage">${esc(line)}</p>`)
      .join('');
    const brideDetails = (inv.brideDetails || [])
      .map((line) => `<p class="inv-lineage">${esc(line)}</p>`)
      .join('');

    const isReceptionOnly = document.body?.dataset?.inviteMode === 'reception';
    const invDates = isReceptionOnly ? '21st January 2027' : (cfg?.date?.full || '18–21 January 2027');

    invSec.className = 'inv-section bg-white px-6 py-20 text-center sm:px-8 v3-section v3-entered';
    invSec.innerHTML = `
      <div class="inv-card mx-auto max-w-md text-center">
        ${inv.mantra ? `<p class="inv-mantra">${esc(inv.mantra)}</p>` : ''}
        ${inv.shloka ? `<p class="inv-shloka">${esc(inv.shloka).replace(/\n/g, '<br />')}</p>` : ''}
        <div class="inv-divider" aria-hidden="true"></div>
        <div class="rs-monogram font-cormorant text-[2.8rem] tracking-widest text-[#876d49]" aria-hidden="true">
          <span>${firstInitial}</span><span class="rs-amp mx-1 text-[#b08d57] italic">&amp;</span><span>${secondInitial}</span>
        </div>
        ${inv.blessings ? `<p class="inv-blessings">${esc(inv.blessings)}</p>` : ''}
        <p class="inv-intro">${esc(inv.message || '').replace(/\n/g, '<br />')}</p>
        <div class="inv-couple-block">
          <div class="inv-person">
            <h3 class="inv-name font-blosta-script">${esc(cfg?.names?.groom || 'Parth')}</h3>
            ${groomDetails}
          </div>
          <p class="inv-with">with</p>
          <div class="inv-person">
            <h3 class="inv-name font-blosta-script">${esc(cfg?.names?.bride || 'Shivangi')}</h3>
            ${brideDetails}
          </div>
        </div>
        <p class="inv-dates">${esc(invDates)}</p>
        ${inv.regards ? `<p class="inv-regards">${esc(inv.regards)}</p>` : ''}
      </div>
    `;
  }

  function openLightbox(ev, day, cfg) {
    const prevFocus = document.activeElement;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const back = document.createElement('div');
    back.className = 'occ-modal-back';
    back.innerHTML = `
      <div class="occ-modal" role="dialog" aria-modal="true" aria-label="${esc(ev.title)}">
        <button type="button" class="occ-modal__close" aria-label="Close">&times;</button>
        <div class="occ-modal__art occ-card--${esc(ev.theme)}">
          <img src="${esc(ev.image)}" alt="${esc(ev.title)} celebration illustration" />
          ${
            ev.video
              ? `<video class="occ-card__video" src="${esc(ev.video)}" poster="${esc(ev.image)}" autoplay muted loop playsinline webkit-playsinline preload="auto" aria-hidden="true"></video>`
              : ''
          }
          <div class="occ-card__overlay">
            ${ev.kicker ? `<p class="occ-card__kicker">${esc(ev.kicker)}</p>` : ''}
            <p class="${ev.kicker ? 'occ-card__title' : 'occ-card__title occ-card__title--hero'}">${esc(ev.title)}</p>
            <p class="occ-card__date">${esc(ev.date)}</p>
            <p class="occ-card__time">${esc(ev.time)}</p>
            <p class="occ-card__venue">${esc(ev.venue)}</p>
            ${ev.note ? `<p class="occ-card__note">${esc(ev.note)}</p>` : ''}
          </div>
        </div>
        <div class="occ-modal__footer">
          <button type="button" class="occ-modal__btn" data-occ-add-cal>${CAL_SVG}<span style="margin-left:.45rem">Add to Calendar</span></button>
          <a class="occ-modal__btn" href="${esc(day.mapHref)}" target="_blank" rel="noopener noreferrer">${PIN_SVG}<span style="margin-left:.45rem">View Venue</span></a>
        </div>
      </div>
    `;
    document.body.append(back);
    requestAnimationFrame(() => back.classList.add('in'));

    const close = () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      back.classList.remove('in');
      setTimeout(() => back.remove(), 220);
      if (prevFocus && typeof prevFocus.focus === 'function') prevFocus.focus();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);

    back.addEventListener('click', (e) => {
      if (e.target === back || e.target.closest('.occ-modal__close')) {
        close();
        return;
      }
      if (e.target.closest('[data-occ-add-cal]') && window.WedCalendar) {
        const single = [{
          title: `Parth & Shivangi — ${ev.title}`,
          start: ev.startIso,
          end: ev.endIso,
          location: ev.venue,
          details: `${ev.title} (${ev.time}) at ${ev.venue}.`
        }];
        close();
        window.WedCalendar.open(single, {
          heading: `${ev.title} · ${ev.date}`,
          note: `${ev.time} · ${ev.venue}`
        });
      }
    });
  }

  function renderInterlude(fb) {
    if (!fb) return '';
    return `
      <div class="occ-interlude">
        <div class="occ-interlude__card">
          ${fb.eyebrow ? `<p class="occ-interlude__eyebrow">${esc(fb.eyebrow)}</p>` : ''}
          <p class="occ-interlude__title">${esc(fb.title)}</p>
          <p class="occ-interlude__time">${esc(fb.time)}</p>
          <p class="occ-interlude__venue">${esc(fb.venue)}</p>
        </div>
      </div>
    `;
  }

  function renderCard(ev) {
    const toneClass = ev.tone || 'light';
    return `
      <div class="occ-card-wrap">
        <article class="occ-card occ-card--${esc(toneClass)}" tabindex="0" role="button" aria-label="${esc(ev.title)} — ${esc(ev.date)}, ${esc(ev.time)} at ${esc(ev.venue)}" data-occ-id="${esc(ev.id)}">
          <span class="occ-card__lace occ-card__lace--left" aria-hidden="true"></span>
          <span class="occ-card__lace occ-card__lace--right" aria-hidden="true"></span>
          <div class="occ-card__media">
            <img class="occ-card__img" src="${esc(ev.image)}" alt="${esc(ev.title)} illustration" loading="lazy" />
            ${
              ev.video
                ? `<video class="occ-card__video" data-src="${esc(ev.video)}" poster="${esc(ev.image)}" autoplay muted loop playsinline webkit-playsinline preload="metadata" disablepictureinpicture disableremoteplayback aria-hidden="true"></video>`
                : ''
            }
            <div class="occ-card__overlay">
              ${ev.kicker ? `<p class="occ-card__kicker">${esc(ev.kicker)}</p>` : ''}
              <h4 class="${ev.kicker ? 'occ-card__title' : 'occ-card__title occ-card__title--hero'}">${esc(ev.title)}</h4>
              <p class="occ-card__date">${esc(ev.date)}</p>
              <p class="occ-card__time">${esc(ev.time)}</p>
              <p class="occ-card__venue">${esc(ev.venue)}</p>
            </div>
          </div>
        </article>
        ${ev.note ? `<p class="occ-card__caption-note">${esc(ev.note)}</p>` : ''}
      </div>
      ${renderInterlude(ev.followedBy)}
    `;
  }

  function upgradeSaveDateCalendar(cfg) {
    const oldBtn = document.querySelector('#addCalBtn');
    if (!oldBtn || oldBtn.dataset.occCalBound) return;
    const events = getAllCalendarEvents(cfg);
    if (!events.length || !window.WedCalendar) return;

    const newBtn = oldBtn.cloneNode(true);
    newBtn.dataset.occCalBound = '1';
    oldBtn.replaceWith(newBtn);
    window.WedCalendar.attach(newBtn, () => events, {
      heading: 'Parth & Shivangi — Celebrations',
      note: '18–21 January 2027 · Udaipur & Ahmedabad'
    });
  }

  function mount() {
    const cfg = window.ROSERAIE_CONFIG;
    if (!cfg) return;

    removeStockCollage();
    removeDressCodeSection(cfg);
    removeRsvpAndClosingSections(cfg);
    applyReceptionOnlyPruning();
    enhanceInvitationSection(cfg);
    upgradeSaveDateCalendar(cfg);

    const occ = cfg.occasions;
    if (!occ?.days?.length) return;

    const timeEl = document.querySelector('.rs-time');
    const section = timeEl?.closest('section');
    if (!section || section.dataset.occMounted === '1') return;

    section.dataset.occMounted = '1';
    section.className = 'rs-occasions-section v3-section v3-entered';

    const isReceptionOnly = document.body?.dataset?.inviteMode === 'reception';
    const visibleDays = isReceptionOnly ? occ.days.filter((d) => d.id === 'day-3') : occ.days;

    const lookup = new Map();
    const daysHtml = visibleDays
      .map((day, idx) => {
        day.events.forEach((ev) => lookup.set(ev.id, { ev, day }));
        const hasInterlude = day.events.some((ev) => Boolean(ev.followedBy));
        const gridClass =
          day.events.length === 1
            ? 'occ-grid occ-grid--one'
            : hasInterlude
              ? 'occ-grid occ-grid--interlude'
              : day.events.length === 2
                ? 'occ-grid occ-grid--two'
                : 'occ-grid';
        const journeyHtml = day.id === 'day-2' && visibleDays[idx + 1]?.id === 'day-3' ? renderJourneyCard() : '';
        return `
          <div class="occ-day-block">
            <div class="occ-day-bar">
              <div class="occ-day-meta">
                <span class="occ-day-tag">${esc(day.dayName)}</span>
                <h3 class="occ-day-title">${esc(day.dateLabel)}</h3>
              </div>
              <a class="occ-day-venue" href="${esc(day.mapHref)}" target="_blank" rel="noopener noreferrer">
                ${PIN_SVG}
                <span>${esc(day.venue)}</span>
              </a>
            </div>
            <div class="${gridClass}">
              ${day.events.map(renderCard).join('')}
            </div>
          </div>
          ${journeyHtml}
        `;
      })
      .join('');

    section.innerHTML = `
      <div class="occ-shell">
        ${daysHtml}
      </div>
    `;

    section.querySelectorAll('.occ-card').forEach((card) => {
      const open = () => {
        const match = lookup.get(card.dataset.occId);
        if (match) openLightbox(match.ev, match.day, cfg);
      };
      card.addEventListener('click', open);
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          open();
        }
      });
    });

    /* Stream and auto-play visible occasion videos seamlessly (like wedvo event-videos.js) */
    const videos = Array.from(section.querySelectorAll('.occ-card__video[data-src]'));
    if (videos.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
              if (!target.getAttribute('src')) {
                target.setAttribute('src', target.dataset.src);
                target.load();
              }
              target.muted = true;
              target.play().catch(() => {});
            } else if (!target.paused) {
              target.pause();
            }
          });
        },
        { rootMargin: '250px 0px', threshold: 0.05 }
      );
      videos.forEach((v) => io.observe(v));
    }
  }

  mount();
  const root = document.querySelector('#app');
  if (root) new MutationObserver(mount).observe(root, { childList: true, subtree: true });
})();
