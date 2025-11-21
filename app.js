// kod för "meny-toggle" för responisv design från: https://stackoverflow.com/questions/71827204/in-tailwindcss-are-you-expected-to-write-your-own-js-to-make-mobile-menus-work
document.getElementById('menu-toggle').addEventListener('click', function() {
    const menu = document.getElementById('navbar-default');
    menu.classList.toggle('hidden');
});
