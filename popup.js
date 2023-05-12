document.addEventListener('DOMContentLoaded', () => {
  const apiKeyInput = document.getElementById('apiKey');
  const saveBtn = document.getElementById('saveBtn');
  const saveStatus = document.getElementById('saveStatus');
  const summarizeBtn = document.getElementById('summarizeBtn');
  const loadingEl = document.getElementById('loading');
  const summaryResult = document.getElementById('summaryResult');

  chrome.storage.local.get(['openaiApiKey'], (result) => {
    if (result.openaiApiKey) apiKeyInput.value = result.openaiApiKey;
  });

  saveBtn.addEventListener('click', () => {
    chrome.storage.local.set({ openaiApiKey: apiKeyInput.value.trim() }, () => {
      saveStatus.style.display = 'block';
      setTimeout(() => saveStatus.style.display = 'none', 2000);
    });
  });

  summarizeBtn.addEventListener('click', () => {
    summarizeBtn.disabled = true;
    loadingEl.style.display = 'block';
    summaryResult.style.display = 'none';

    chrome.tabs.query({active: true, currentWindow: true}, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'extractVideoData' }, (response) => {
        if (!response || response.error) {
          loadingEl.style.display = 'none';
          summarizeBtn.disabled = false;
          summaryResult.innerHTML = `<span style="color:red">Error: ${response ? response.error : 'No active video found.'}</span>`;
          summaryResult.style.display = 'block';
          return;
        }

        chrome.runtime.sendMessage({
          action: 'summarizeText',
          text: response.text,
          method: response.method
        }, (res) => {
          loadingEl.style.display = 'none';
          summarizeBtn.disabled = false;

          if (res && res.error) {
            summaryResult.innerHTML = `<span style="color:red">Error: ${res.error}</span>`;
            summaryResult.style.display = 'block';
            return;
          }

          if (res && res.summary) {
            summaryResult.innerHTML = `<strong>Method:</strong> ${response.method}<br/><br/>${res.summary.replace(/\\n/g, '<br/>')}`;
            summaryResult.style.display = 'block';
          }
        });
      });
    });
  });
});
