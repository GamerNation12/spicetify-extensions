// MGN Auto-Updating Loader - Instant API OTA Version
(async function loadExtension() {
  // Use raw.githubusercontent to bypass the 60 req/hr API rate limit!
  const API_URL = "https://raw.githubusercontent.com/GamerNation12/spicetify-extensions/main/beautiful-release-date/extension-core.js";
  const notify = (message) => {
    try { Spicetify?.showNotification?.(message); } catch (_) {}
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
    notify(`Beautiful Release Date could not load: ${error.message || 'network error'}. Check your connection and restart Spotify.`);
  }
})();
