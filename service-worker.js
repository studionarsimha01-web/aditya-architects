self.addEventListener('install', event => {
  event.waitUntil(
    caches.open('aditya-architects').then(cache => {
      return cache.addAll([
        './',
        './index.html',
        './style.css',
        './script.js'
      ]);
    })
  );
});
