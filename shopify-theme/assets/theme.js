document.documentElement.classList.add('js');
document.addEventListener('submit',(event)=>{if(event.target.matches('[data-product-form]')){const button=event.target.querySelector('button[type="submit"]');if(button){button.disabled=true;button.textContent='Ajout en cours…';}}});
