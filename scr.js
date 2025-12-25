function burger(){
    var menu=document.getElementById('menu');
    menu.classList.toggle("show");
}
function hron(){
    var dropdown=document.getElementById('dropdown');
    if(dropdown.style.display==='block'){
        dropdown.style.display='none';
    }
    else{
        dropdown.style.display='block';
    }
}
function searchArticles() {
    const input = document.getElementById('searchInput');
    const filter = input.value.toUpperCase();
    const articles = document.getElementsByClassName('article-block');   
    for (let i = 0; i < articles.length; i++) {
        const title = articles[i].getAttribute('data-title').toUpperCase();
        if (title.indexOf(filter) > -1) {
            articles[i].style.display = '';
        } else {
            articles[i].style.display = 'none';
        }
    }
}
document.addEventListener('DOMContentLoaded', function() {
    var typed = new Typed('#typed-text', {
        strings: [
            'Исследуйте историю от Т-18 до Т-14 "Армата".',
            'Узнайте о легендарном Т-34 и его модификациях.',
            'Откройте для себя эволюцию танкостроения за 100 лет.'
        ],
        typeSpeed: 50,
        backSpeed: 30,
        loop: true,
        showCursor: true,
        cursorChar: '|'
    });
});
function animateStats() {
    animateValue('tankCount', 0, 40, 1000);
    animateValue('pageCount', 0, 5, 1000);
    animateValue('yearSpan', 0, 107, 1000);
}
function animateValue(id, start, end, duration) {
    var obj = document.getElementById(id);
    var startTime = null;
    function step(timestamp) {
        if (!startTime) startTime = timestamp;
        var progress = Math.min((timestamp - startTime) / duration, 1);
        var value = Math.floor(progress * (end - start) + start);
        obj.innerHTML = value;
        if (progress < 1) {
            window.requestAnimationFrame(step);
        }
    }
    window.requestAnimationFrame(step);
}
setTimeout(animateStats, 1000);