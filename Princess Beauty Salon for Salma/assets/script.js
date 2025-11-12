// تشغيل/إيقاف الفيديو
const video=document.querySelector('.hero-video');
const btn=document.getElementById('playPauseBtn');
if(btn){btn.addEventListener('click',()=>{video.paused?video.play():video.pause();});}

// fade-in للصور والكروت
const items=document.querySelectorAll('.grid-mini-gallery img,.card');
const observer=new IntersectionObserver(entries=>{entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('fade-in');}})},{threshold:0.1});
items.forEach(item=>observer.observe(item));

// رسالة نجاح الطلب/تواصل
const forms=document.querySelectorAll('.order-form');
forms.forEach(form=>{form.addEventListener('submit',e=>{e.preventDefault();alert('تم إرسال النموذج بنجاح!');form.reset();});});
