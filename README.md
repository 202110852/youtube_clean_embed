# YouTube Clean Embed

A Chrome extension that hides distracting overlay elements from YouTube embed players to provide a clean viewing experience.

## Features

- **Hide Pause Overlay**: Remove the large play button and controls that appear when pausing embedded videos
- **Hide End Screen**: Eliminate the recommendation screen that appears after video completion  
- **Hide Recommendation Cards**: Remove pop-up recommendation cards that appear during video playback
- **Individual Controls**: Toggle each feature independently with dedicated switches
- **Master Toggle**: Turn all features on or off with a single control

## Installation

1. Download the extension from [Chrome Web Store](https://chrome.google.com/webstore)
2. Click "Add to Chrome" to install
3. The extension will automatically work on websites with embedded YouTube videos

## Usage

1. Click the extension icon in your browser toolbar
2. Toggle the switches to enable/disable specific features:
   - Hide Pause Overlay
   - Hide End Screen  
   - Hide Recommendation Cards
3. Use "Turn On/Off All" to control all features at once

## Perfect For

- Online learning platforms (Inflearn, Coursera, etc.)
- Educational content websites
- Blog videos
- Professional training materials

## Privacy & Security

- **No Data Collection**: Does not collect, store, or transmit any personal information
- **Local Storage Only**: All settings are stored locally on your device
- **No External Communication**: No communication with YouTube or other servers
- **Open Source**: Transparent codebase for security verification

## Technical Details

- Compatible with all websites that embed YouTube videos
- Lightweight and fast with minimal resource usage
- Non-intrusive: Only hides visual elements, doesn't modify YouTube functionality
- Built on Manifest V3 for enhanced security and performance

## Development

### Prerequisites

- Chrome browser
- Basic knowledge of Chrome extension development

### Setup

1. Clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode"
4. Click "Load unpacked" and select the project folder

### File Structure

```
youtube_clean_embed/
├── manifest.json          # Extension manifest
├── content.js            # Content script for YouTube iframes
├── popup.html            # Extension popup UI
├── popup.js              # Popup functionality
├── popup.css             # Popup styling
├── icon.png              # Extension icon
├── privacy_policy.txt    # Privacy policy
└── README.md             # This file
```

## License

MIT License - see [LICENSE](LICENSE) file for details.

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## Support

If you encounter any issues or have suggestions, please open an issue on GitHub.

## Changelog

### v1.0.0
- Initial release
- Hide pause overlay, end screen, and recommendation cards
- Individual and master toggle controls
- Settings sync across devices
