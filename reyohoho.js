(function() {
    console.log('ReYohoho plugin loaded');

    const server = 'https://reyohoho.github.io/reyohoho/';

    // пишем в настройки Lampa
    Lampa.Storage.set('server_base', server);

    console.log('ReYohoho server set:', server);
})();

