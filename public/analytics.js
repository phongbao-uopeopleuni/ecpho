(() => {
  const productionHosts = ['www.ecphonoodlehousenc.com', 'ecphonoodlehousenc.com'];
  if (!productionHosts.includes(window.location.hostname) ||
      document.getElementById('ecpho-ga4-tag')) return;

  const measurementId = 'G-X58Q03Q4G6';
  window.dataLayer = window.dataLayer || [];
  window.gtag = window.gtag || function () {
    window.dataLayer.push(arguments);
  };

  // Keep GA4 measurement separate from advertising storage and audience requests.
  window.gtag('consent', 'default', {
    ad_storage: 'denied',
    ad_user_data: 'denied',
    ad_personalization: 'denied',
  });
  window.gtag('js', new Date());
  // Enhanced Measurement handles React Router history changes. Don't send a second page_view.
  window.gtag('config', measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });

  const tag = document.createElement('script');
  tag.id = 'ecpho-ga4-tag';
  tag.async = true;
  tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(measurementId);
  document.head.appendChild(tag);
})();
