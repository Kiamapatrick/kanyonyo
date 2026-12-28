const nav=document.querySelector('nav'),b=document.getElementById('burger');
b.onclick=()=>b.setAttribute('aria-expanded',nav.classList.toggle('open'));
