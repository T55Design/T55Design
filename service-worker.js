const CACHE_NAME = "./images/2026_07_09_07_42_IMG_5287.png";

const filesToCache = [
    "./",
    "./index.html",
    "./style.css",
    "./script.js",
    "./manifest.json",
    "./images/2026_07_09_07_42_IMG_5287.png"
];


self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => cache.addAll(filesToCache))
    );

});


self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys.map(key => {

                    if(key !== CACHE_NAME){
                        return caches.delete(key);
                    }

                })
            );

        })
    );

});


self.addEventListener("fetch", event => {

    event.respondWith(
        caches.match(event.request)
        .then(response => response || fetch(event.request))
    );

});


self.addEventListener("activate", event => {

event.waitUntil(

caches.keys().then(keys => {

return Promise.all(

keys.map(key=>{

if(key !== CACHE_NAME){

return caches.delete(key);

}

})

);

})

);

});