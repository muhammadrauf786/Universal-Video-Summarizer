chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'summarizeText') {
    chrome.storage.local.get(['openaiApiKey'], async (result) => {
      const apiKey = result.openaiApiKey;
      if (!apiKey) {
        sendResponse({ error: 'Missing API Key in extension options.' });
        return;
      }

      const prompt = `You are a helpful assistant. Summarize the following video captions or OCR text into a concise, easily readable summary with bullet points.

Source Method: ${request.method}
Text:
"${request.text.substring(0, 15000)}"`;

      try {
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${apiKey}`
          },
          body: JSON.stringify({
            model: "gpt-3.5-turbo",
            messages: [{ role: "user", content: prompt }],
            temperature: 0.7
          })
        });

        const data = await response.json();
        if (data.error) throw new Error(data.error.message);

        const summary = data.choices[0].message.content.trim();
        sendResponse({ summary: summary });
      } catch (err) {
        sendResponse({ error: err.message });
      }
    });
    return true; 
  }
});
