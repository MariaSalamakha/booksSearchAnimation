const searchBlock = document.querySelector('#input-field');
const divs = document.querySelectorAll('.books');

searchBlock.addEventListener('keyup', function(event) {
    const word = event.target.value.toLowerCase();
    divs.forEach (book => {
        book.querySelector('h3').textContent.toLowerCase().includes(word) ? 
        (book.style.display = 'block') :
        (book.style.display = 'none');
    })
})

gsap.to(".books", {opacity: 1, duration: 3, delay: 1, stagger: 1})