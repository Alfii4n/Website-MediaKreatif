const slides = [{"src":"assets/1.webp","title":"Sampul"},{"src":"assets/2.webp","title":"About Me"},{"src":"assets/3.webp","title":"Software Skills"},{"src":"assets/4.webp","title":"Skills"},{"src":"assets/5.webp","title":"Desain"},{"src":"assets/6.webp","title":"Timeline"},{"src":"assets/8.webp","title":"Profile"},{"src":"assets/9.webp","title":"Result"},{"src":"assets/10.webp","title":"Short Movie"},{"src":"assets/11.webp","title":"Terima Kasih"}];
const box=document.getElementById('lightbox'), img=document.getElementById('light-img'), counter=document.getElementById('counter');
let current=0;
function show(i){current=(i+slides.length)%slides.length;img.src=slides[current].src;img.alt=slides[current].title;counter.textContent=(current+1)+' / '+slides.length;box.classList.add('open');document.body.style.overflow='hidden'}
function hide(){box.classList.remove('open');document.body.style.overflow=''}
document.querySelectorAll('.work-card').forEach(b=>b.addEventListener('click',()=>show(Number(b.dataset.index))));
document.getElementById('close').onclick=hide;document.getElementById('prev').onclick=()=>show(current-1);document.getElementById('next').onclick=()=>show(current+1);
box.addEventListener('click',e=>{if(e.target===box)hide()});
document.addEventListener('keydown',e=>{if(!box.classList.contains('open'))return;if(e.key==='Escape')hide();if(e.key==='ArrowRight')show(current+1);if(e.key==='ArrowLeft')show(current-1)});
document.getElementById('menu').onclick=()=>document.getElementById('nav').classList.toggle('show');
document.querySelectorAll('#nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('show')));
document.getElementById('year').textContent=new Date().getFullYear();
