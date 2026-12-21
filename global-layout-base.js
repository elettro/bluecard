(function () {
  if (document.body && document.body.hasAttribute('data-bc-layout-exception')) return;

  const UPCOMING_EVENTS_URL = '/upcoming-events/';
  const SPEAKERS_BUREAU_URL = '/speakers-bureau/';

  var navTarget = document.getElementById('bc-global-nav');
  if (navTarget) {
    navTarget.innerHTML = `
<style id="bc-desktop-header-layout">
@media (min-width:981px){
  .bc-top-donate-strip{display:grid!important;min-height:112px!important;padding:10px 28px!important;grid-template-columns:minmax(280px,1fr) auto minmax(280px,1fr)!important;column-gap:28px!important}
  .bc-top-brand{grid-column:1!important;justify-self:start!important;display:inline-flex!important;align-items:center!important;text-decoration:none!important}
  .bc-top-brand img{display:block!important;width:auto!important;height:101px!important;max-width:449px!important;object-fit:contain!important}
  .bc-top-donate-btn{grid-column:2!important}
  .bc-top-contact{grid-column:3!important}
  .bluecard-nav-inner{min-height:58px!important;justify-content:center!important;padding:0 18px!important}
  .site-logo{display:none!important}
  .bluecard-nav .menu{display:flex!important;flex:0 1 auto!important;flex-wrap:nowrap!important;justify-content:center!important;gap:4px!important}
  .bluecard-nav .menu>li>a{padding:10px 14px!important}
}
</style>
<style id="bc-nav-hover-underline-animation">
@media (min-width:981px){
  #bc-global-nav .bluecard-nav .menu>li>a{position:relative}
  #bc-global-nav .bluecard-nav .menu>li>a::after{content:"";position:absolute;left:14px;right:14px;bottom:0;height:3px;border-radius:999px;background:#0b4f9c;transform:scaleX(0);transform-origin:center;transition:transform 280ms cubic-bezier(.22,.61,.36,1);pointer-events:none}
  #bc-global-nav .bluecard-nav .menu>li:hover>a::after,
  #bc-global-nav .bluecard-nav .menu>li:focus-within>a::after{transform:scaleX(1)}
}
</style>
<div class="bc-top-donate-strip" role="region" aria-label="Donate call to action">
  <a class="bc-top-brand" href="/" aria-label="The Blue Card home">
    <img src="/images/logo/TBC-TAGLINE_HORIZ-700.webp" alt="The Blue Card. Assisting Holocaust Survivors in Need">
  </a>
  <a class="bc-top-donate-btn" href="/donate/" rel="noopener noreferrer">DONATE</a>
  <div class="bc-top-contact" aria-label="The Blue Card contact information">
    <a class="bc-top-contact-link" href="tel:2122392251">
      <svg class="bc-top-contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.6 10.8c1.7 3.4 4.2 5.9 7.6 7.6l2.5-2.5c.3-.3.8-.4 1.2-.3 1.3.4 2.6.6 4 .6.6 0 1 .4 1 1V21c0 .6-.4 1-1 1C10.9 22 2 13.1 2 2c0-.6.4-1 1-1h3.8c.6 0 1 .4 1 1 0 1.4.2 2.7.6 4 .1.4 0 .9-.3 1.2l-2.5 2.6Z"></path></svg>
      <span>212.239.2251</span>
    </a>
    <a class="bc-top-contact-link" href="mailto:info@bluecard.org">
      <svg class="bc-top-contact-icon" width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M3 5h18c.6 0 1 .4 1 1v12c0 .6-.4 1-1 1H3c-.6 0-1-.4-1-1V6c0-.6.4-1 1-1Zm9 7.2L4.7 7H4v.8l8 5.7 8-5.7V7h-.7L12 12.2Z"></path></svg>
      <span>info@bluecard.org</span>
    </a>
  </div>
</div>
<nav class="bluecard-nav" aria-label="Main Navigation">
  <div class="bluecard-nav-mobile-bar">
    <a class="bluecard-nav-logo" href="/" aria-label="The Blue Card home">
      <img src="/images/logo/blue-card-logo-300.webp" width="300" height="450" alt="The Blue Card">
    </a>
    <button class="bluecard-nav-toggle" type="button" aria-expanded="false" aria-controls="bluecard-main-menu" aria-label="Toggle navigation menu">
      <span></span><span></span><span></span>
    </button>
  </div>
  <div class="bluecard-nav-inner">
    <ul class="menu" id="bluecard-main-menu">
    <li><a href="/">Home</a></li>
    <li class="menu-item-has-children"><a href="/who-we-are/">Who We Are</a><ul class="sub-menu"><li><a href="/our-mission/">Our Mission</a></li><li><a href="/our-supporters/">Our Supporters</a></li></ul></li>
    <li class="menu-item-has-children"><a href="/how-we-help/">How We Help</a><ul class="sub-menu"><li><a href="/emergency-assistance/">Emergency Assistance</a></li><li><a href="/ongoing-support/">Ongoing Support</a></li><li><a href="/medication-assistance/">Medication Assistance</a></li><li><a href="/health-well-being/">Health &amp; Well-Being</a></li></ul></li>
    <li class="menu-item-has-children"><a href="/apply-here/">Apply Here</a><ul class="sub-menu"><li><a href="/new-applicant/">New Applicant</a></li><li><a href="/current-beneficiaries/">Current Beneficiaries</a></li><li><a href="/referring-agencies/">Referring Agencies</a></li><li><a href="/resources/">Resources</a></li></ul></li>
    <li class="menu-item-has-children"><a class="bluecard-nav-parent" href="#" aria-haspopup="true">Become Involved</a><ul class="sub-menu"><li><a href="/donate/">Donate</a></li><li><a href="/bnei-mitzvah-simcha-project">B’nei Mitzvah Simcha Project</a></li><li><a href="/team-blue-card/">Team Blue Card</a></li><li><a href="/volunteering/">Volunteering</a></li><li><a href="${UPCOMING_EVENTS_URL}">Upcoming Events</a></li><li><a href="https://bluecardcoffee.org/" target="_blank" rel="noopener noreferrer">Blue Card Coffee</a></li></ul></li>
    <li class="menu-item-has-children"><a href="/education-outreach/">Holocaust Education</a><ul class="sub-menu"><li><a href="/interactive-hologram/">Interactive Hologram</a></li><li><a href="/education-outreach/">Resources For Caretakers</a></li><li><a href="/speakers-bureau/">Speakers Bureau</a></li><li><a href="/special-tribute/">Special Tribute</a></li></ul></li>
    <li class="menu-item-has-children"><a class="bluecard-nav-parent" href="#" aria-haspopup="true">Media</a><ul class="sub-menu"><li><a href="/press/">Press</a></li><li><a href="/podcast/">Podcast</a></li><li><a href="/video-links/">Video Library</a></li></ul></li>
    <li class="menu-item-has-children"><a class="bluecard-nav-parent" href="#" aria-haspopup="true">More</a><ul class="sub-menu"><li><a href="/board-members/">Board Members</a></li><li><a href="/staff/">Staff Members</a></li><li><a href="/contact/">Contact Us</a></li><li><a href="/990-financials/">990 &amp; Financials</a></li><li><a href="/archive/">Archive</a></li></ul></li>
    </ul>
  </div>
</nav>`;

    var currentPath = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
    var navLinks = navTarget.querySelectorAll('.menu a');
    navLinks.forEach(function (link) {
      if (link.getAttribute('href') === '#') return;
      if (new URL(link.href, window.location.origin).origin !== window.location.origin) return;
      var linkPath = new URL(link.href, window.location.origin).pathname.replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
      if (linkPath === currentPath.replace(/\/index\.html$/, '')) {
        link.setAttribute('aria-current', 'page');
        var parentItem = link.closest('.menu-item-has-children');
        var parentLink = parentItem ? parentItem.querySelector(':scope > a') : null;
        if (parentLink && parentLink !== link) {
          parentLink.setAttribute('aria-current', 'page');
        }
      }
    });

    var nav = navTarget.querySelector('.bluecard-nav');
    var navToggle = navTarget.querySelector('.bluecard-nav-toggle');
    var navParents = navTarget.querySelectorAll('a.bluecard-nav-parent[href="#"]');
    navParents.forEach(function (parent) {
      parent.addEventListener('click', function (event) {
        event.preventDefault();
      });
    });

    if (nav && navToggle) {
      navToggle.addEventListener('click', function () {
        var expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        nav.classList.toggle('is-open', !expanded);
      });
    }
  }

  // Email signup CTA above the global footer (Constant Contact form -> "JOIN OUR EMAIL LIST")
  (function addEmailSignup() {
    var CTCT_FORM_ID = '8a6c5794-3773-4d96-a0e9-c05739395bc8';
    var CTCT_M = '4ebbf9c73f31aeae9ec1f0bb2a432f8f';
    var footer = document.getElementById('bc-global-footer');
    if (!footer || document.getElementById('bc-email-signup')) return;
    // Pages that already embed the form (newsletter posts) keep their own block.
    if (document.querySelector('.ctct-inline-form[data-form-id="' + CTCT_FORM_ID + '"]')) return;

    if (!document.getElementById('bc-email-signup-style')) {
      var style = document.createElement('style');
      style.id = 'bc-email-signup-style';
      style.textContent = [
        '#bc-email-signup{background:#edf6ff;border-top:1px solid #d6e6f7;font-family:Arial,Helvetica,sans-serif;color:#0d2f57}',
        '#bc-email-signup .bc-signup-inner{max-width:1280px;margin:0 auto;padding:48px 20px;display:grid;grid-template-columns:minmax(0,1fr) minmax(0,460px);gap:40px;align-items:center}',
        '#bc-email-signup h2{margin:0 0 10px;color:#0057a8;font-size:30px;line-height:1.2;font-weight:700}',
        '#bc-email-signup p{margin:0;font-size:17px;line-height:1.6;color:#16324f}',
        '#bc-email-signup .ctct-form-defaults{padding:0!important;background:transparent!important}',
        '#bc-email-signup .ctct-form-custom .ctct-form-header,#bc-email-signup .ctct-form-custom .ctct-form-text{display:none!important}',
        '#bc-email-signup .ctct-form-success .ctct-form-header{color:#0057a8!important;font-family:Arial,Helvetica,sans-serif!important;font-size:22px!important;margin:0 0 8px!important}',
        '#bc-email-signup .ctct-form-success .ctct-form-text{color:#16324f!important;font-family:Arial,Helvetica,sans-serif!important;font-size:15px!important}',
        '#bc-email-signup .ctct-form-label{color:#0d2f57!important;font-family:Arial,Helvetica,sans-serif!important;font-size:15px!important}',
        '#bc-email-signup .ctct-form-element{border:1px solid #9fb9d6!important;border-radius:5px!important;font-size:16px!important}',
        '#bc-email-signup .ctct-form-button{background:#0057a8!important;border-color:#0057a8!important;border-radius:5px!important;font-weight:700!important;font-family:Arial,Helvetica,sans-serif!important}',
        '#bc-email-signup .ctct-form-button:hover{background:#00427d!important;border-color:#00427d!important}',
        '#bc-email-signup .ctct-form-footer,#bc-email-signup .ctct-gdpr-text{font-size:12px!important;color:#5d7188!important}',
        '@media (max-width:767px){#bc-email-signup .bc-signup-inner{grid-template-columns:1fr;gap:20px;padding:36px 20px;text-align:center}#bc-email-signup h2{font-size:24px}}'
      ].join('\n');
      document.head.appendChild(style);
    }

    var section = document.createElement('section');
    section.id = 'bc-email-signup';
    section.setAttribute('aria-labelledby', 'bc-email-signup-title');
    section.innerHTML = '<div class="bc-signup-inner"><div class="bc-signup-copy">' +
      '<h2 id="bc-email-signup-title">Join Our Email List</h2>' +
      '<p>Survivor stories, impact updates and ways to help, delivered to your inbox from The Blue Card.</p>' +
      '</div><div class="bc-signup-form"><div class="ctct-inline-form" data-form-id="' + CTCT_FORM_ID + '"></div></div></div>';
    footer.parentNode.insertBefore(section, footer);

    if (!document.getElementById('signupScript')) {
      window._ctct_m = CTCT_M;
      var ctct = document.createElement('script');
      ctct.id = 'signupScript';
      ctct.src = 'https://static.ctctcdn.com/js/signup-form-widget/current/signup-form-widget.min.js';
      ctct.async = true;
      ctct.defer = true;
      document.body.appendChild(ctct);
    }
  })();

  var footerTarget = document.getElementById('bc-global-footer');
  if (footerTarget) {
    footerTarget.innerHTML = `
<div class="bc-global-wrap"><footer class="bc-footer"><div class="bc-footer-inner"><div class="bc-footer-top"><div class="bc-footer-brand"><a class="bc-footer-logo-link" href="/" aria-label="The Blue Card home"><img class="bc-footer-logo" src="/images/logo/blue-card-logo-300.webp" width="300" height="450" loading="lazy" alt="The Blue Card"></a><p>Assisting Holocaust Survivors in Need</p><img class="bc-security" src="/images/footer/verified-secure.gif" alt="Verified and secured"></div><div class="bc-footer-col"><h2>The Blue Card</h2><ul><li><a href="/our-mission/">Our Mission</a></li><li><a href="/our-supporters/">Our Supporters</a></li><li><a href="/special-tribute/">Special Tribute</a></li><li><a href="/video-links/">The Blue Card Videos</a></li><li><a href="/apply-here/">How to Apply</a></li><li><a href="/new-applicant/">New Applicant</a></li><li><a href="/current-beneficiaries/">Current Beneficiaries</a></li><li><a href="/referring-agencies/">Referring Agencies</a></li><li><a href="/resources/">Resources</a></li></ul></div><div class="bc-footer-col"><h2>Get Involved</h2><ul><li><a href="/become-involved/">Become Involved</a></li><li><a href="/donate/">Donate</a></li><li><a href="/bnei-mitzvah-simcha-project">B’nei Mitzvah Simcha Project</a></li><li><a href="/team-blue-card/">Team Blue Card</a></li><li><a href="/volunteering/">Volunteering</a></li><li><a href="${UPCOMING_EVENTS_URL}">Upcoming Events</a></li><li><a href="https://bluecardcoffee.org/" target="_blank" rel="noopener noreferrer">Blue Card Coffee</a></li></ul></div><div class="bc-footer-col"><h2><a href="/how-we-help/">How We Help</a></h2><ul><li><a href="/emergency-assistance/">Emergency Assistance</a></li><li><a href="/ongoing-support/">Ongoing Support</a></li><li><a href="/medication-assistance/">Medication Assistance</a></li><li><a href="/health-well-being/">Health &amp; Well-Being</a></li></ul></div><div class="bc-footer-col"><h2>More Information</h2><ul><li><a href="/press/">Press</a></li><li><a href="/new-york/">Survivors in New York City</a></li><li><a href="/south-florida/">Survivors in South Florida</a></li><li><a href="/interactive-hologram/">Interactive Hologram</a></li><li><a href="/video-links/">Video Links</a></li><li><a href="/board-members/">Board Members</a></li><li><a href="/staff/">Staff Members</a></li><li><a href="/report-to-the-community/">Report to the Community</a></li><li><a href="/990-financials/">990 &amp; Financials</a></li><li><a href="/facts-about-holocaust-survivors/">Facts About Holocaust Survivors</a></li><li><a href="https://app.candid.org/profile/6907262/the-blue-card-inc-13-1623910" target="_blank" rel="noopener noreferrer">Guidestar</a></li></ul></div></div><div class="bc-badges"><a href="https://www.charitywatch.org/" target="_blank" rel="noopener noreferrer" aria-label="America's Best Charities"><img src="/images/footer/logo-bestin-blue-card-fund-150x150.png" alt="America's Best Charities"></a><a href="https://app.candid.org/profile/6907262/the-blue-card-inc-13-1623910" target="_blank" rel="noopener noreferrer" aria-label="Candid Gold Transparency 2025"><img src="/images/footer/image0-150x150.webp" alt="Candid Gold Transparency 2025"></a><a href="https://www.charitynavigator.org/ein/131623910" target="_blank" rel="noopener noreferrer" aria-label="Charity Navigator Four Star Charity"><img src="/images/footer/Charity-Navigator-Logo.webp" alt="Charity Navigator Four Star Charity"></a></div><div class="bc-footer-bottom"><div class="bc-footer-legal">The Blue Card is a 501(c)(3) organization and our tax ID number is 13-1623910.</div><div class="bc-footer-copy">© 2026 The Blue Card. All rights reserved.</div><div class="bc-footer-social" aria-label="The Blue Card social media links"><a href="https://www.facebook.com/TheBlueCard/" target="_blank" rel="noopener noreferrer" aria-label="The Blue Card on Facebook"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M13.5 21v-8h2.7l.4-3h-3.1V8.1c0-.9.3-1.6 1.6-1.6h1.7V3.8c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.2V10H8v3h2.5v8h3z"></path></svg></a><a href="https://www.instagram.com/bluecard1934/" target="_blank" rel="noopener noreferrer" aria-label="The Blue Card on Instagram"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2Zm0 2A3.8 3.8 0 0 0 4 7.8v8.4A3.8 3.8 0 0 0 7.8 20h8.4a3.8 3.8 0 0 0 3.8-3.8V7.8A3.8 3.8 0 0 0 16.2 4H7.8Zm9.4 1.5a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Z"></path></svg></a><a href="https://twitter.com/TheBlueCard" target="_blank" rel="noopener noreferrer" aria-label="The Blue Card on X"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M18.9 3H22l-6.8 7.8L23 21h-6.1l-4.8-6.3L6.6 21H3.5l7.3-8.3L1.4 3h6.2l4.3 5.7L18.9 3Zm-1.1 16h1.7L6.7 4.9H5l12.8 14.1Z"></path></svg></a><a href="https://www.youtube.com/channel/UCHKI9z16MJZ5v6vsxnqEbgw" target="_blank" rel="noopener noreferrer" aria-label="The Blue Card on YouTube"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M23 12s0-3.3-.4-4.8a3.1 3.1 0 0 0-2.2-2.2C18.8 4.5 12 4.5 12 4.5s-6.8 0-8.4.5a3.1 3.1 0 0 0-2.2 2.2C1 8.7 1 12 1 12s0 3.3.4 4.8a3.1 3.1 0 0 0 2.2 2.2c1.6.5 8.4.5 8.4.5s6.8 0 8.4-.5a3.1 3.1 0 0 0 2.2-2.2c.4-1.5.4-4.8.4-4.8ZM10 15.5v-7l6 3.5-6 3.5Z"></path></svg></a><a href="https://www.linkedin.com/company/the-blue-card-inc/" target="_blank" rel="noopener noreferrer" aria-label="The Blue Card on LinkedIn"><svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false"><path d="M6.3 8.2a2.1 2.1 0 1 1 0-4.2 2.1 2.1 0 0 1 0 4.2ZM4.4 9.8h3.8V21H4.4V9.8Zm6.2 0H14v1.5h.1c.5-.9 1.8-1.9 3.7-1.9 4 0 4.7 2.6 4.7 6V21h-3.8v-4.9c0-1.2 0-2.7-1.7-2.7s-1.9 1.3-1.9 2.6V21h-3.8V9.8Z"></path></svg></a></div><div class="bc-footer-policies" style="grid-column:1 / -1;"><a href="https://bluecard.org/terms-and-conditions/" rel="noopener noreferrer">Terms &amp; Conditions</a> | <a href="/sms-opt-in-policy/">SMS Opt-In Policy</a> | <a href="/privacy-policy/">Privacy Policy</a> | <a href="/sitemap/">Sitemap</a></div></div></div></footer></div>`;
  }

  var normalizedPath = (window.location.pathname || '/').replace(/\/index\.html$/, '').replace(/\/+$/, '') || '/';
  if (normalizedPath === '/' || normalizedPath === '/') {
    var homepageHeroTitle = document.querySelector('main > section:first-of-type h1');
    if (homepageHeroTitle) {
      homepageHeroTitle.textContent = 'HOLOCAUST SURVIVORS STILL NEED OUR HELP';
    }

    var firstRealityCard = document.querySelector('main > section:nth-of-type(2) .grid > div:first-child');
    if (firstRealityCard) {
      var firstRealityValue = firstRealityCard.querySelector('h3');
      var firstRealityDescription = firstRealityCard.querySelector('p');
      if (firstRealityValue) firstRealityValue.textContent = '78%';
      if (firstRealityDescription) firstRealityDescription.textContent = 'Have difficulty performing daily activities such as dressing, washing, and cooking.';
    }

    var oldSurvivorQuote = Array.from(document.querySelectorAll('main blockquote')).find(function (quote) {
      return quote.textContent.indexOf("The Blue Card didn't just pay my medical bills") !== -1;
    });
    if (oldSurvivorQuote) {
      var oldSurvivorSection = oldSurvivorQuote.closest('section');
      if (oldSurvivorSection) oldSurvivorSection.remove();
    }

    var programsSection = document.getElementById('core-programs');
    if (programsSection && !document.getElementById('homepage-survivor-cta')) {
      var survivorCta = document.createElement('section');
      survivorCta.id = 'homepage-survivor-cta';
      survivorCta.className = 'py-20 md:py-24 archival-gradient text-on-primary';
      survivorCta.innerHTML = `
<div class="max-w-5xl mx-auto px-6 text-center">
  <blockquote class="text-3xl md:text-5xl font-headline font-semibold leading-snug mb-7 italic">“The Blue Card didn't just pay my medical bills; they saw me. They remembered me when I felt the world had forgotten.”</blockquote>
  <div class="h-1 w-20 bg-primary-fixed-dim mx-auto mb-6"></div>
  <cite class="block not-italic font-label uppercase tracking-widest text-primary-fixed text-lg mb-10">— Sarah G., Holocaust Survivor</cite>
  <a class="donate-rollover inline-flex flex-col items-center justify-center bg-surface-container-lowest text-primary px-10 py-5 rounded-xl text-xl font-bold hover:bg-white active:scale-95 transition-all shadow-xl shadow-black/10" href="/donate/" rel="noopener noreferrer">
    <span>Join us in helping</span>
    <span>Holocaust Survivors</span>
  </a>
</div>`;
      programsSection.parentNode.insertBefore(survivorCta, programsSection);
    }
  }
})();