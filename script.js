const menu=document.querySelector('.menu');
const nav=document.querySelector('.header nav');
if(menu&&nav){menu.addEventListener('click',()=>nav.classList.toggle('open'));nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')))}
const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');obs.unobserve(e.target)}}),{threshold:.1});
document.querySelectorAll('.reveal').forEach(e=>obs.observe(e));
const form=document.querySelector('#form');
if(form){form.addEventListener('submit',e=>{e.preventDefault();if(!form.checkValidity()){form.reportValidity();return}document.querySelector('#status').textContent='Thank you. Your consultation request has been received.';form.reset()})}
