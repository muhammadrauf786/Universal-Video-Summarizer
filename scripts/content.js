let interceptedText = "";

const interceptScript = document.createElement('script');
interceptScript.textContent = `
  const originalFetch = window.fetch;
  window.fetch = async function(...args) {
    const url = args[0] && typeof args[0] === 'string' ? args[0] : (args[0] && args[0].url ? args[0].url : '');
    const res = await originalFetch.apply(this, args);
    if (url.includes('.vtt') || url.includes('.srt')) {
      res.clone().text().then(text => {
        window.postMessage({ type: 'VTT_INTERCEPTED', text: text }, '*');
      }).catch(e => {});
    }
    return res;
  };
`;
(document.head || document.documentElement).appendChild(interceptScript);

window.addEventListener('message', (event) => {
  if (event.source !== window) return;
  if (event.data && event.data.type === 'VTT_INTERCEPTED') {
    interceptedText += " " + event.data.text.replace(/<[^>]*>?/gm, ''); 
  }
});

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'extractVideoData') {
    const video = document.querySelector('video');
    
    if (!video) {
      sendResponse({ error: 'No video element found on this page.' });
      return;
    }

    if (video.mediaKeys) {
      sendResponse({ error: 'DRM Protected Video detected (Widevine). Cannot scrape or intercept securely.' });
      return;
    }

    if (interceptedText.trim().length > 100) {
      sendResponse({ method: 'Network Interception (.vtt)', text: interceptedText });
      return;
    }

    const captionElement = document.querySelector('.captions-text, .ytp-caption-segment, [role="button"][aria-pressed="true"]');
    if (captionElement && captionElement.innerText) {
      sendResponse({ method: 'DOM Caption Extraction', text: captionElement.innerText });
      return;
    }

    try {
      const canvas = document.createElement('canvas');
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      const ctx = canvas.getContext('2d');
      ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
      const dataUrl = canvas.toDataURL('image/jpeg', 0.5);
      
      sendResponse({ method: 'Visual Frame Capture (Fallback)', text: '[Simulated OCR Data from frame] - Video is playing without closed captions.' });
    } catch(e) {
      sendResponse({ error: 'Failed to capture video frame (CORS or DRM restrictions).' });
    }
    return true;
  }
});
