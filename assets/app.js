(() => {
 const cfg=window.BARBER_CONFIG||{};
 const $=(s,root=document)=>root.querySelector(s), $$=(s,root=document)=>[...root.querySelectorAll(s)];
 const phone=cfg.phoneDisplay||'(11) 99999-9999';
 $$('[data-phone]').forEach(el=>el.textContent=phone);
 $$('[data-instagram]').forEach(el=>el.textContent=cfg.instagram||'@seuinstagram');
 $$('[data-address]').forEach(el=>el.textContent=cfg.address||'Adicione o endereço completo da barbearia');
 $$('[data-city]').forEach(el=>el.textContent=cfg.city||'Sua cidade — UF');
 const wa=()=>`https://wa.me/${(cfg.whatsapp||'').replace(/\D/g,'')}?text=${encodeURIComponent(cfg.bookingMessage||'Olá! Gostaria de agendar um horário.')}`;
 $$('[data-whatsapp]').forEach(a=>{a.href=wa();a.target='_blank';a.rel='noopener'});
 const ig=$('[data-instagram-link]'); if(ig) ig.href=cfg.instagramUrl||'https://instagram.com/';
 const toggle=$('.menu-toggle'),nav=$('.nav'); if(toggle&&nav) toggle.addEventListener('click',()=>{nav.classList.toggle('open');toggle.setAttribute('aria-expanded',nav.classList.contains('open'))});
 $$('.nav a').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
 const contactModal=$('#contact-modal');
 const openContact=()=>{if(contactModal)contactModal.classList.add('open')};
 $$('[data-open-contact]').forEach(b=>b.addEventListener('click',openContact));
 $$('[data-close-modal]').forEach(b=>b.addEventListener('click',()=>b.closest('.modal')?.classList.remove('open')));
 $$('.modal').forEach(m=>m.addEventListener('click',e=>{if(e.target===m)m.classList.remove('open')}));
 document.addEventListener('keydown',e=>{if(e.key==='Escape') $$('.modal.open').forEach(m=>m.classList.remove('open'))});
 const detail=$('#detail-modal');
 $$('.service-card,.cut-card').forEach(card=>card.addEventListener('click',()=>{
  if(!detail)return;
  const name=card.dataset.name||$('h3',card)?.textContent||'Serviço';
  const price=card.dataset.price||$('.price,.cut-price',card)?.textContent||'';
  const desc=card.dataset.description||$('p',card)?.textContent||'Atendimento personalizado para o seu estilo.';
  $('#detail-title',detail).textContent=name;$('#detail-price',detail).textContent=price;$('#detail-description',detail).textContent=desc;
  detail.classList.add('open');
 }));
 const filters=$$('.filter-btn');filters.forEach(btn=>btn.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;$$('.cut-card').forEach(card=>card.hidden=!(f==='all'||card.dataset.category===f))}));
 const lightbox=$('#lightbox');$$('.gallery-item').forEach(item=>item.addEventListener('click',()=>{if(!lightbox)return;const img=$('img',item);$('#lightbox-image').src=img.src;$('#lightbox-image').alt=img.alt;lightbox.classList.add('open')}));
 const mapBtn=$('[data-map-link]');if(mapBtn){if(cfg.mapsUrl){mapBtn.href=cfg.mapsUrl;mapBtn.target='_blank'}else{mapBtn.addEventListener('click',e=>{e.preventDefault();toast('Adicione o link do mapa em assets/config.js para ativar a rota.')})}}
 const toastEl=$('.toast');function toast(msg){if(!toastEl)return;toastEl.textContent=msg;toastEl.classList.add('show');setTimeout(()=>toastEl.classList.remove('show'),2600)}
 const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');observer.unobserve(entry.target)}}),{threshold:.12});$$('.reveal').forEach(el=>observer.observe(el));
 // Sem tilt via pointer: evita disputa de transform durante a rolagem e animações reveal.
 const header=$('.header');
 const updateHeader=()=>{if(header)header.classList.toggle('scrolled',window.scrollY>24)};
 updateHeader();window.addEventListener('scroll',updateHeader,{passive:true});
 const year=$('[data-year]');if(year)year.textContent=new Date().getFullYear();
})();
