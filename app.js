const $ = s => document.querySelector(s);
const toggle = $('.toggle'), menu = $('#menu'), modal = $('#modal'), film = $('#modal video');
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label',open ? 'Закрыть меню' : 'Открыть меню');
  menu.classList.toggle('open',open);
}
toggle.addEventListener('click',()=>{
  setMenu(!menu.classList.contains('open'));
  if(menu.classList.contains('open')) menu.querySelector('a').focus({preventScroll:true});
});
document.addEventListener('click', e => { if (!toggle.contains(e.target)) setMenu(false); });
document.addEventListener('keydown', e => {
  if(e.key==='Escape' && menu.classList.contains('open')) {setMenu(false);toggle.focus();}
});
document.addEventListener('focusin', e => {if(!e.target.closest('header')) setMenu(false)});
matchMedia('(max-width:960px)').addEventListener('change',()=>setMenu(false));
const pending = {
  max:['Бот в MAX','Пока попробовать проверку можно в Telegram.'],
  maxChannel:['Школа в MAX','Ссылка на канал появится позже. Сейчас проверку можно попробовать в Telegram.'],
  channel:['Новости школы','Пока готовим ссылку на канал, можно попробовать первую версию репетитора.'],
  contact:['Учителям и партнёрам','Здесь появится контакт команды. Пока можно посмотреть, как репетитор проверяет работу.'],
  privacy:['Политика конфиденциальности','Документ готовится к публикации.'],
  agreement:['Пользовательское соглашение','Документ готовится к публикации.'],
  offer:['Публичная оферта','Документ готовится к публикации.']
};
function show(key){
  const play=key==='instagram';
  const [title, body] = pending[key] || ['Рилс команды',''];
  $('#modal-heading').textContent=title;
  $('#notice p').textContent=body;
  $('#notice .btn').hidden=['privacy','offer','agreement'].includes(key);
  $('#notice').hidden=play;
  film.hidden=!play;
  modal.classList.toggle('playing',play);
  modal.showModal();
  if(play) film.play().catch(()=>{film.controls=true});
}
document.querySelectorAll('[data-link]').forEach(a=>{
  const key=a.dataset.link,href=window.schoolLinks[key];
  if(href){
    a.href=href;
    if(/^https:/.test(href)){a.target='_blank';a.rel='noopener noreferrer'}
    if(key==='instagram' && !a.closest('footer')) a.textContent='Смотреть рилсы';
  } else {
    a.setAttribute('role','button');a.setAttribute('aria-haspopup','dialog');a.tabIndex=0;
    a.addEventListener('click',()=>show(key));
    a.addEventListener('keydown',e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();a.click()}});
  }
});
$('[data-reel]').addEventListener('click',()=>show('instagram'));
$('.close').addEventListener('click',()=>modal.close());
modal.addEventListener('click',e=>{if(e.target===modal)modal.close()});
modal.addEventListener('close',()=>{film.pause();if(film.readyState)film.currentTime=0});
if ('IntersectionObserver' in window) {
 const wave=new IntersectionObserver(entries=>{
   for (const e of entries) if(e.isIntersecting){e.target.classList.add('live');wave.unobserve(e.target)}
 },{threshold:.27});
 wave.observe($('#launch'));
}
