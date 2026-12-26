const nav=document.querySelector('nav'),b=document.getElementById('burger');
b.onclick=()=>b.setAttribute('aria-expanded',nav.classList.toggle('open'));
const f=document.getElementById('f');
if(f)f.onsubmit=async e=>{e.preventDefault();const s=document.getElementById('status'),btn=f.querySelector('button');
btn.disabled=true;s.textContent='Sending your message…';
try{const r=await fetch(f.action,{method:'POST',body:new FormData(f)});const j=await r.json();if(!j.ok)throw 0;f.reset();s.textContent='Your message has been sent.';}
catch{s.textContent='Your message was not sent. Please email or call us using the details on this page.';}
btn.disabled=false;};
