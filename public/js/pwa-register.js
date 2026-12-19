
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      await navigator.serviceWorker.register("/service-worker.js");
      console.log("PeriFi app support is ready.");
    } catch (error) {
      console.error("PeriFi service worker registration failed:", error);
    }
  });
}
