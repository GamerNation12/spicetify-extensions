// MGN Auto-Updating Loader - Instant API OTA Version
(async function loadExtension() {
  // Use raw.githubusercontent to bypass the 60 req/hr API rate limit!
  const API_URL = "https://raw.githubusercontent.com/GamerNation12/spicetify-extensions/main/beautiful-release-date/extension-core.js";
  const notify = (message, kind = 'info') => {
    try {
      let host = document.getElementById('brd-toast-host');
      if (!host) {
        host = document.createElement('div');
        host.id = 'brd-toast-host';
        Object.assign(host.style, { position: 'fixed', top: '20px', right: '20px', zIndex: '11000', width: 'min(360px, calc(100vw - 32px))', pointerEvents: 'none' });
        document.body.appendChild(host);
      }
      const toast = document.createElement('div');
      toast.className = `brd-toast brd-toast-${kind}`;
      Object.assign(toast.style, { display: 'flex', alignItems: 'center', gap: '11px', padding: '13px 14px', border: '1px solid rgba(255,255,255,.12)', borderRadius: '14px', background: 'rgba(27,29,33,.96)', color: '#f7f7f7', boxShadow: '0 12px 34px rgba(0,0,0,.38)', font: '500 13px/1.4 sans-serif', pointerEvents: 'auto' });
      const body = document.createElement('span');
      body.textContent = message;
      body.style.flex = '1';
      toast.appendChild(body);
      host.appendChild(toast);
      setTimeout(() => toast.remove(), 4800);
    } catch (_) {}
  };
  notify('Loading Beautiful Release Date…');
  
  try {
    const response = await fetch(`${API_URL}?t=${Date.now()}`);
    
    if (!response.ok) throw new Error(`GitHub fetch error: ${response.status}`);
    const code = await response.text();

    const blob = new Blob([code], { type: 'application/javascript' });
    const localUrl = URL.createObjectURL(blob);
    await import(localUrl);
    
    URL.revokeObjectURL(localUrl);
    console.info('🟢 [GN Loader] Successfully synced: Beautiful Release Date');
    
  } catch (error) {
    console.error('[MGN Loader] Failed to load:', error);
    notify(`Beautiful Release Date could not load: ${error.message || 'network error'}. Check your connection and restart Spotify.`, 'error');
  }
})();
