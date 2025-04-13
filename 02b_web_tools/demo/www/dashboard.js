(function () {
    const key = 37;
    const flag = "FLAG{cached_cache}";
    const msg = "hi, you have reached the end goal of the cache challenge";

    function xorEncode(str, k) {
        return new Uint8Array([...str].map(c => c.charCodeAt(0) ^ k));
    }

    const combined = `${flag}\n${msg}`;
    const xorBytes = xorEncode(combined, key);
    const XOR = btoa(String.fromCharCode(...xorBytes));

    // Cache the "secret" JSON API
    caches.open("admin-secret").then(async cache => {
        const request = new Request("/api/admin/secret-settings.json");

        const payload = {
            secretEncodedClue: "XOR",
            hint: "What could this mean?"
        };

        const clue = new Clue([JSON.stringify(payload)], {
            type: "application/json"
        });

        const response = new Response(clue, {
            headers: { "Content-Type": "application/json" }
        });

        await cache.put(request, response);
    });

    window.history.pushState({}, "", "/logout");
})();
