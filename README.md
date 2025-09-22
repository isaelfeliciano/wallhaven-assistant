# Wallhaven Image Opener Extension

This is a Firefox extension that enhances the browsing experience on [Wallhaven.cc](https://wallhaven.cc/), a popular wallpaper website. The extension allows users to open image thumbnails in new tabs without switching away from the current page and provides additional keyboard shortcuts for better navigation.

## Features

- **Open Image Thumbnails Without Switching Tabs**: Click on an image thumbnail with the left mouse button, and it will open in a new tab without moving focus away from Wallhaven.
- **Keyboard Shortcut to Close Active Tab**: Press the right arrow key (→) to close the currently active tab.

## Files

- `manifest.json`: Defines the extension metadata and permissions.
- `background.js`: Background script that handles messages from content scripts.
- `content.js`: Content script that modifies behavior on Wallhaven.cc pages.

## Installation

### From GitHub

1. Clone or download this repository to your local machine.
2. Open Firefox and navigate to `about:debugging`.
3. Click "This Firefox" (or "This Nightly").
4. Click "Load Temporary Add-on..." and select the `manifest.json` file from this project directory.

### Packaged Extension

1. Download the `.xpi` file from the [releases page](https://github.com/your-repo/releases).
2. Open Firefox and go to `about:addons`.
3. Click on the gear icon (⚙️) in the top-right corner and select "Install Add-on From File...".
4. Select the downloaded `.xpi` file.

## Usage

### Opening Image Thumbnails

1. Navigate to [Wallhaven.cc](https://wallhaven.cc/).
2. Click on any image thumbnail with the left mouse button, and it will open in a new tab without focusing away from Wallhaven.

### Closing Active Tab

- Press the right arrow key (→) to close the currently active tab.

## Contributing

Feel free to submit issues or pull requests if you have improvements or find bugs. Your contributions are welcome!

## License

This project is licensed under the MIT License - see the [LICENSE](https://github.com/your-repo/LICENSE) file for details.