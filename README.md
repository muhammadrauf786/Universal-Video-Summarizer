# Universal Video Summarizer

An Advanced Utility Chrome Extension that summarizes HTML5 videos across the web by intercepting WebVTT (`.vtt`) subtitles directly from the browser's network requests or falling back to OCR frame capture.

## Features
- **Network Interception:** Injects a script into the page context to monitor `fetch` requests for subtitles and caches them.
- **DRM Detection:** Automatically detects if a video uses Widevine DRM (like Netflix/Hulu) and respectfully aborts to comply with digital rights without crashing the browser.
- **Fallback Mechanisms:** If no subtitles are sent over the network, it captures a video frame to attempt visual context extraction.
- **AI Summarization:** Formats the captured text into a neat, bulleted summary via OpenAI.

## Setup & Installation
1. Clone this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" in the top right.
4. Click "Load unpacked" and select this project directory.
5. Add your OpenAI API key in the extension popup.

## Usage
- Open a webpage with an HTML5 video player that has subtitles.
- Play the video for a few seconds to let the extension intercept the subtitle file.
- Click the extension icon and select **Summarize Current Video**.

> **White-Hat Educational Disclaimer:** This extension is for educational and accessibility purposes only. It honors DRM protocols (`video.mediaKeys`) and will safely abort on protected content. All code is ethical and complies with GitHub's TOS.
