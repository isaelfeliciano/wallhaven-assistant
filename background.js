let openedTabId = null;

browser.runtime.onMessage.addListener((message, sender) => {
  if (message.action === "openImage") {
    // Open the image in a new tab but don't switch to it
    browser.tabs.create({
      url: message.url,
      active: false
    }).then(tab => {
      openedTabId = tab.id;
    });
  } else if (message.action === "closeTabOnRightArrow") {
    // Close the current tab when right arrow is pressed
    let currentUrl = sender.tab.url;
    browser.tabs.query({active: true, currentWindow: true}).then(tabs => {
      if (tabs[0].id !== openedTabId && tabs[0].url.startsWith('https://wallhaven.cc/')) {
        browser.tabs.remove(tabs[0].id);
      }
    });
  }
});