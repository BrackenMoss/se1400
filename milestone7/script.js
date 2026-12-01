const menuToggle = document.querySelector('.menu-toggle');
menuToggle.addEventListener('click', function()  {
    const cards = document.querySelector('.navigation');
    cards.classList.toggle('shown');
});
const otherToggle = document.querySelector('#other-toggle');
const otherTextbox = document.querySelector('.other-textbox');
otherToggle.addEventListener('change', function() {
    console.log('changed')
    otherTextbox.classList.toggle('shown');
})
