let next = document.querySelector('.next');
let prev = document.querySelector('.prev');
let total = document.querySelectorAll('.item').length;
let current = 1;

function updateCounter() {
    document.getElementById('counter').textContent = current + ' / ' + total;
}

next.addEventListener('click', function() {
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').appendChild(items[0]);
    current = current < total ? current + 1 : 1;
    updateCounter();
});

prev.addEventListener('click', function() {
    let items = document.querySelectorAll('.item');
    document.querySelector('.slide').prepend(items[items.length - 1]);
    current = current > 1 ? current - 1 : total;
    updateCounter();
});