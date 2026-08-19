const mobileBtn = document.querySelector('.btn-mobile');
const navLink   = document.getElementById('nav-links');
const icon      = document.querySelector('.btn-mobile i');

mobileBtn.addEventListener('click', () => {

    navLink.classList.toggle('show');
    icon.classList.toggle('fa-times');
    icon.classList.toggle('fa-bars');
 
});

window.addEventListener('scroll', () => {

    const header = document.getElementById('header-menu');

    if(window.scrollY > 0){

        header.style.boxShadow = '0 2px 6px rgba(0, 0, 0, 0.1)';
    }
    else{

        header.style.boxShadow = 'none';
    }

});