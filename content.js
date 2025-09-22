// Modify the way preview links are handled when clicked with the left mouse button
document.querySelectorAll('.thumb .preview').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    if (e.button === 0) { // Check for left click
      e.preventDefault();

      let url = this.href;
      browser.runtime.sendMessage({ action: "openImage", url: url });
    }
  });
});

// Add event listener for right arrow key press
document.addEventListener('keydown', function(e) {
  if (e.key === 'ArrowRight') {
    browser.runtime.sendMessage({ action: "closeTabOnRightArrow" });
  }
});