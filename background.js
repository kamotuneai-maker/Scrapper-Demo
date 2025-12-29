// This tells Chrome to open the Side Panel when the extension icon is clicked
chrome.sidePanel
  .setPanelBehavior({ openPanelOnActionClick: true })
  .catch((error) => console.error(error));

// Optional: Listen for when the extension is installed
chrome.runtime.onInstalled.addListener(() => {
  console.log("KAM AI Side Panel extension installed.");
});