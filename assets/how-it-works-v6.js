// Не ставьте 2! · Как это работает · v6
(() => {
'use strict';
const old=document.querySelector('section.steps#steps');
if(!old||!window.ResizeObserver||!CSS.supports('position','sticky'))return;
const styles=document.createElement('style');
styles.textContent=".ns-demo,.ns-demo *{box-sizing:border-box}\n.ns-story{position:relative;scroll-margin-top:-14px;overflow-anchor:none;background:#1f2021;--travel:clamp(1240px,310vh,3200px);--travel:clamp(1240px,310svh,3200px);height:calc(100vh + var(--travel));height:calc(100dvh + var(--travel))}\n.ns-demo{position:sticky;top:0;overflow-anchor:none;overflow:hidden;height:100vh;height:100dvh;color:white;background:#1f2021;font:400 18px/1.35 Plex,Arial,sans-serif;-webkit-font-smoothing:antialiased;text-align:left;isolation:isolate}\n.ns-stage{position:absolute;width:1440px;height:810px;top:0;left:50%;margin:0;transform-origin:top left;overflow:visible}\n.ns-demo :is(button,h2,h3,ol,p,li){margin:0;padding:0;color:inherit;background:transparent;border:0;font:inherit;list-style:none}\n.ns-demo h2{position:absolute;top:0;width:100%;text-align:center}\n.ns-demo h2 img{display:block;width:auto;height:38.4px;margin:auto}\n.ns-demo .ns-lead{position:absolute;top:55px;color:#e2e2e5;width:100%;text-align:center}\n.ns-notes li{position:absolute;width:298px;will-change:transform,opacity}\n.ns-notes li:nth-child(odd){left:8.8%}.ns-notes li:nth-child(even){right:7.7%}\n.ns-notes li:nth-child(1){top:172px}.ns-notes li:nth-child(2){top:255px}\n.ns-notes li:nth-child(3){top:478px}.ns-notes li:nth-child(4){top:545px}\n.ns-notes h3{display:block;font:500 25px/1.28 Plex,Arial,sans-serif;letter-spacing:-.24px}\n.ns-notes p{display:block;color:#e4e4e6;font-size:18px;line-height:1.415;text-wrap:pretty;margin-top:12px;max-width:276px}\n.ns-phone{position:absolute;left:50%;top:0;margin-left:-201px;width:402px;height:874px;transform-origin:201px 0;color:#101010;font:400 17px/21px -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",Arial,sans-serif;letter-spacing:-.36px;text-align:left}\n.ns-glass{position:absolute;inset:0;border-radius:68px;overflow:hidden;background:#a1bb99 url(\"assets/steps-wall-v4.webp\") 50% 50% / cover no-repeat;isolation:isolate}\n.ns-bezel{position:absolute;pointer-events:none;max-width:none;inset:-23px auto auto -24px;width:450px;height:920px}\n.ns-phone .ns-toggle{position:absolute;inset:0;width:402px;height:var(--active-height,635px);cursor:pointer;touch-action:manipulation;outline:0;border-radius:68px;-webkit-tap-highlight-color:transparent}\n.ns-phone .ns-toggle:focus-visible{outline:3px solid white;outline-offset:5px}\n.ns-a11y{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden;white-space:nowrap}\n.ns-top{position:absolute;inset:0 0 auto;height:126px}\n.ns-status,.ns-bar{display:flex;align-items:center;font-size:17px;line-height:22px;font-weight:600;letter-spacing:.1px;justify-content:space-between}\n.ns-status{position:absolute;top:21px;left:52px;right:31px;height:22px;gap:6px;letter-spacing:-.2px;font-family:system-ui,-apple-system,Arial,sans-serif}\n.ns-status span{flex:1}\n.ns-status img{height:13px;width:auto;display:block}\n.ns-status img:last-child{width:27px}\n.ns-bar{position:absolute;top:62px;left:16px;right:16px;height:44px}\n.ns-peer,.ns-back{border-radius:29px;display:flex;justify-content:center;align-items:center;background:#ffffffe0;box-shadow:inset 0 0 0 .7px #fffd,inset 0 1px 2px #fff,0 4px 17px #1924210f;backdrop-filter:blur(13px) saturate(1.45);-webkit-backdrop-filter:blur(13px) saturate(1.45)}\n.ns-back{width:59px;height:44px;gap:3px}\n.ns-back span{display:inline-block;width:18px;border-radius:18px;color:white;background:#111;text-align:center;font:500 13px/18px -apple-system,BlinkMacSystemFont,Arial,sans-serif}\n.ns-bar .ns-pic{display:block;border-radius:50%;height:44px;width:44px;object-fit:cover;border:1.5px solid #fff9}\n.ns-peer{position:absolute;left:50%;transform:translateX(-50%);flex-direction:column;min-width:134px;height:44px;padding:4px 16px;font-size:16px;letter-spacing:-.26px;line-height:19px}\n.ns-peer b{font-weight:600}\n.ns-peer small{color:#747579;font-size:12px;font-weight:400;line-height:15px;letter-spacing:0}\n.ns-chat{position:absolute;inset:0;overflow:hidden;mask-image:linear-gradient(to bottom,transparent 58px,rgba(0,0,0,.1) 90px,black 122px);-webkit-mask-image:linear-gradient(to bottom,transparent 58px,rgba(0,0,0,.1) 90px,black 122px)}\n.ns-thread{position:absolute;inset:0}\n.ns-thread>*{position:absolute;top:0;left:12px;width:312px;transform-origin:6% 96%}\n.ns-thread .ns-day{left:50%;width:max-content;margin-left:-39px;padding:2px 11px 3px;border-radius:16px;color:#fff;background:#263f295c;font:500 13px/18px -apple-system,BlinkMacSystemFont,Arial,sans-serif;letter-spacing:-.14px}\n.ns-cover{display:block;width:312px;height:136px;object-fit:cover;border-radius:16px 16px 0 0}\n.ns-panel>div{position:absolute;top:136px;width:100%;left:0;transform-origin:50% 0}\n.ns-msg{padding:5.5px 11px 6px;background:#fff;border-radius:16px 16px 16px 5px;color:#080808;box-shadow:0 .6px .6px #0001;letter-spacing:-.38px;line-height:21px;white-space:pre-wrap;overflow-wrap:break-word}\n.ns-panel .ns-msg{border-radius:0 0 16px 5px}\n.ns-thread .ns-out{left:auto;right:12px;transform-origin:96% 95%;border-radius:16px 16px 5px 16px;background:#effedd;width:fit-content;max-width:312px}\n.ns-panel .ns-msg,.ns-review .ns-msg{position:relative}\n.ns-msg:before{content:'';position:absolute;left:-5.5px;bottom:0;width:13.6px;height:32px;background:url(\"assets/tail.svg\") bottom/100% no-repeat}\n.ns-out:before{left:auto;right:-5.5px;transform:scaleX(-1);background-image:url(\"assets/tail-alt.svg\")}\n.ns-msg:after{content:\"\";display:block;clear:both}\n.ns-break{display:block;height:11px}\n.ns-msg time{display:inline-flex;align-items:center;gap:3px;color:#8b8b8e;float:right;font-size:11px;line-height:14px;letter-spacing:.04px;font-variant-numeric:tabular-nums;margin:8px -1px -2px 7px}\n.ns-out time{color:#519545}.ns-out svg{width:16px;height:11px}\n.ns-menu{display:grid;grid-template-columns:1fr;gap:3px;margin-top:3px}\n.ns-menu div{height:42px;line-height:42px;font-size:16px;font-weight:500;letter-spacing:-.23px;text-align:center;background:#33473985;color:white;border-radius:8px;box-shadow:inset 0 0 0 .5px #ffffff38}\n.ns-menu .ns-blue{background:#208beb}\n.ns-app{position:relative}.ns-app svg{position:absolute;right:6px;top:6px}\n.ns-grid{grid-template-columns:repeat(3,1fr)}\n.ns-grid .ns-wide{grid-column:span 3}\n.ns-menu div:last-child{border-radius:8px 8px 15px 15px}\n.ns-narrow .ns-notes li{width:265px}\n.ns-narrow .ns-notes h3{font-size:23px}\n.ns-narrow .ns-notes li:nth-child(odd){left:4.5%}.ns-narrow .ns-notes li:nth-child(even){right:4%}\n.ns-compact h2{top:0}.ns-compact h2 img{height:27px}\n.ns-compact .ns-lead{top:40px;font-size:15.5px}\n.ns-compact .ns-notes li:nth-child(n){top:83px;left:24px;right:24px;width:auto;text-align:left;max-width:400px;margin:auto}\n.ns-compact .ns-notes h3{font-size:21px;line-height:1.24;letter-spacing:-.25px}\n.ns-compact .ns-notes p{font-size:16px;line-height:1.35;margin-top:7px;max-width:none;color:#ececef}\n\n/* Keep the phone's text metrics stable on rotation. */\n.ns-demo{-webkit-text-size-adjust:100%;text-size-adjust:100%}\n.ns-demo .ns-vh{position:absolute;height:100vh;height:100svh;width:0;visibility:hidden;pointer-events:none}\n\n.ns-fit h2 img{height:25px}\n.ns-fit .ns-lead{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden}\n.ns-fit .ns-notes li:nth-child(n){top:42px;left:20px;right:20px}\n.ns-fit .ns-notes h3{font-size:20px}\n.ns-fit .ns-notes p{font-size:15.5px;line-height:1.32;margin-top:5px}\n\n.ns-short h2 img{height:22px}\n.ns-short .ns-notes li:nth-child(n){top:36px;left:16px;right:16px}\n.ns-short .ns-notes h3{font-size:19px}\n.ns-short .ns-notes p{font-size:14.5px;line-height:1.28;margin-top:4px}\n.ns-wideview h2,.ns-wideview .ns-lead,.ns-wideview .ns-notes li:nth-child(n){left:var(--text-left);width:var(--text-width);margin:0;text-align:left;right:auto}\n.ns-wideview h2{top:calc(50% - 114px)}\n.ns-wideview h2 img{max-width:100%;height:auto;width:257px;margin:0}\n.ns-wideview .ns-lead{top:calc(50% - 75px);font-size:15px;line-height:1.3}\n.ns-wideview .ns-notes li:nth-child(n){top:calc(50% - 3px)}\n.ns-wideview .ns-notes h3{font-size:21px}\n.ns-wideview .ns-notes p{font-size:16px;margin-top:7px}\n.ns-wideview .ns-phone{left:var(--phone-center)}\n\n/* New explanations rise into view. Keep earlier captions available on large screens. */\n.ns-notes li{opacity:0;transform:translateY(14px);visibility:hidden;pointer-events:none;transition:opacity .2s,transform .28s,visibility 0s .28s}\n.ns-notes li[aria-hidden=false]{visibility:visible;pointer-events:auto;transform:none;opacity:.61;transition:opacity .36s,transform .46s cubic-bezier(.2,.68,.24,1)}\n.ns-notes li[aria-current],.ns-notes li:focus-within{opacity:1}\n.ns-notes h3 button{cursor:pointer;text-align:left;border-radius:4px}\n.ns-notes h3 button:focus-visible{outline:2px solid white;outline-offset:5px}\n@media(hover:hover){.ns-notes li:has(button:hover){opacity:1}}\n.ns-compact .ns-notes li{transform:translateY(-5px);transition:opacity .13s,transform .18s,visibility 0s .18s}\n.ns-compact .ns-notes li[aria-current]{transform:none;animation:ns-caption .54s cubic-bezier(.22,.75,.3,1) both}\n@keyframes ns-caption{0%,22%{opacity:0;transform:translateY(11px)}100%{opacity:1;transform:none}}\n.ns-compact .ns-notes h3 button{pointer-events:none;cursor:default;opacity:1;-webkit-text-fill-color:currentColor}\n.ns-demo .ns-grid div:nth-child(3){background:#208beb}\n.ns-demo .ns-toggle{border-radius:68px 68px 0 0}\n/* Use a fade above the controls, outside the last line of chat. */\n.ns-demo{--foot:calc(50px + env(safe-area-inset-bottom,0px));--headroom:80px}\n.ns-demo::after{content:\"\";position:absolute;inset:auto 0 0;height:calc(var(--foot) + 26px);pointer-events:none;background:linear-gradient(transparent,#1f2021e8 55%,#1f2021)}\n.ns-demo .ns-pages{position:absolute;z-index:1;bottom:0;left:50%;transform:translateX(-50%);height:var(--foot);padding-bottom:env(safe-area-inset-bottom,0px);display:flex;align-items:center;justify-content:center}\n.ns-pages button{display:grid;place-items:center;min-width:25px;width:25px;height:44px;border-radius:14px;touch-action:manipulation;transition:width .5s cubic-bezier(.22,.78,.28,1)}\n.ns-pages button::before{content:\"\";width:7px;height:7px;border-radius:10px;background:#fff;opacity:.4;transition:width .5s cubic-bezier(.22,.78,.28,1),opacity .36s}\n.ns-pages button[aria-current]{width:46px}\n.ns-pages button[aria-current]::before{width:28px;opacity:.88}\n.ns-pages button:focus-visible{outline:2px solid #fff;outline-offset:-3px}\n@media(hover:hover){.ns-pages button:hover::before{opacity:1}}\n@media(max-width:960px){.ns-demo{--headroom:73px}}\n@media(max-height:740px){.ns-demo{--foot:calc(44px + env(safe-area-inset-bottom,0px))}}\n@media(max-height:540px){.ns-demo{--headroom:60px}}\n@media(prefers-reduced-motion:reduce){\n .ns-demo .ns-notes li,.ns-pages button,.ns-pages button::before,.ns-thread *{transition:none!important;animation:none!important}\n}\n@media print{.ns-story{height:auto}.ns-demo{position:relative}.ns-demo .ns-pages{display:none}}\n/* In landscape the dots sit beneath the caption, away from the message. */\n.ns-demo:has(.ns-wideview)::after{height:18px}\n@media(max-height:400px) {\n .ns-wideview h2{top:8px}\n .ns-wideview h2 img{width:224px}\n .ns-wideview .ns-lead{top:42px;font-size:14px}\n .ns-wideview .ns-notes li:nth-child(n){top:calc(50% - 38px)}\n .ns-wideview .ns-notes h3{font-size:19px}\n .ns-wideview .ns-notes p{font-size:15px;line-height:1.3;margin-top:6px}\n}\n@media(prefers-reduced-motion:no-preference) {\n .ns-story.ns-approach .ns-notes li:first-child{visibility:hidden;opacity:0;transform:translateY(14px);transition:none;animation:none}\n}\n";
document.head.append(styles);
const tpl=document.createElement('template');
tpl.innerHTML="<section class=\"ns-story\" id=\"steps\" data-step=\"1\" aria-label=\"Как работает проверка в Telegram\">\n  <div class=\"ns-demo\" data-showreel=\"v6\">\n  <div class=\"ns-stage\">\n    <h2><img src=\"assets/title-how.svg\" alt=\"Как это работает\"></h2>\n    <p class=\"ns-lead\">Пример проверки задания № 19 в Telegram</p>\n    <ol class=\"ns-notes\">\n      <li><h3><button type=\"button\">Выбираешь задание</button></h3><p>Нажми «Проверить ответ» и выбери номер задания из второй части ЕГЭ.</p></li>\n      <li><h3><button type=\"button\">Отправляешь ответ</button></h3><p>Пришли условие и ответ одним сообщением. Можно набрать текст или прикрепить фото.</p></li>\n      <li><h3><button type=\"button\">Получаешь разбор</button></h3><p>Бот объясняет, за что ты получил два балла и чего не хватает для третьего.</p></li>\n      <li><h3><button type=\"button\">Уточняешь ответ</button></h3><p>Добавь детали. Чему папа научил Мишу? Как Миша поступил в автобусе?</p></li>\n    </ol>\n    <div class=\"ns-phone\">\n      <div class=\"ns-glass\" aria-hidden=\"true\">\n        <div class=\"ns-chat\">\n          <div class=\"ns-thread\">\n            <div class=\"ns-day\">Сегодня</div>\n            <div class=\"ns-panel\">\n              <img src=\"assets/steps-menu-v4.webp\" width=\"1032\" height=\"456\" alt=\"\" class=\"ns-cover\">\n              <div class=\"ns-pick\">\n                <div class=\"ns-msg\">Проверить ответ<span class=\"ns-break\"></span>Выбери номер задания или пришли условие и ответ текстом, на фото или в альбоме.<time>9:41</time></div>\n                <div class=\"ns-menu ns-grid\"><div>№ 17</div><div>№ 18</div><div>№ 19</div><div>№ 20</div><div>№ 21</div><div>№ 22</div><div>№ 23</div><div>№ 24</div><div>№ 25</div><div class=\"ns-wide ns-blue\">Проверить всю работу</div><div class=\"ns-wide\">‹ К режимам</div></div>\n              </div>\n              <div class=\"ns-ask\">\n                <div class=\"ns-msg\">Проверить ответ · № 19<span class=\"ns-break\"></span>Пришли условие и ответ к № 19 текстом или на фото.<time>9:41</time></div>\n                <div class=\"ns-menu\"><div>Сменить номер</div><div>‹ К режимам</div></div>\n              </div>\n            </div>\n            <div class=\"ns-msg ns-out ns-first\"><span></span><time>9:41</time></div>\n\n            <div class=\"ns-review\">\n              <div class=\"ns-msg\">Задание № 19 — 2 из 3 баллов<span class=\"ns-break\"></span>Первые два примера подходят. В третьем названа функция семьи, но нет примера из жизни.<span class=\"ns-break\"></span>Как исправить<br>• Покажи, чему родители научили ребёнка и как он сам это применил.<span class=\"ns-break\"></span>Кейс № 1<br>Для отзыва укажи этот номер.<time>9:41</time></div>\n              <div class=\"ns-menu\"><div>‹ К режимам</div></div>\n            </div>\n            <div class=\"ns-msg ns-out ns-fixed\"><span></span><time>9:41</time></div>\n          </div>\n        </div>\n        <div class=\"ns-top\">\n          <div class=\"ns-status\"><span>9:41</span><img src=\"assets/cellular.svg\" alt=\"\"><img src=\"assets/wifi.svg\" alt=\"\"><img src=\"assets/battery.svg\" alt=\"\"></div>\n          <div class=\"ns-bar\"><div class=\"ns-back\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\"><path d=\"M16 2L6 12 16 22\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"2.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><span>8</span></div>\n            <div class=\"ns-peer\"><b>Не ставьте 2!</b><small>бот</small></div><img class=\"ns-pic\" src=\"assets/steps-bot-v4.jpg\" alt=\"\">\n          </div>\n        </div>\n      </div>\n      <img class=\"ns-bezel\" alt=\"\" src=\"assets/phone.png\">\n      <button class=\"ns-toggle\" type=\"button\" aria-label=\"Следующий шаг\" aria-describedby=\"ns-help\"></button>\n    </div>\n    <p class=\"ns-a11y\">Ученик выбирает задание № 19, отправляет условие и три примера функций семьи. За два конкретных примера он получает два балла из трёх. По совету бота ученик уточняет третий пример. Папа научил Мишу уступать место пожилым, и Миша сам уступил место бабушке в автобусе.</p>\n    <span class=\"ns-a11y ns-current\" role=\"status\" aria-atomic=\"true\"></span>\n    <span class=\"ns-a11y\" id=\"ns-help\">Прокручивайте страницу или нажимайте на телефон. Стрелки вправо и влево переключают шаги.</span>\n  </div>\n    <div class=\"ns-pages\" role=\"group\" aria-label=\"Шаги проверки ответа\">\n      <button type=\"button\" aria-label=\"Шаг 1. Выбрать задание\"></button>\n      <button type=\"button\" aria-label=\"Шаг 2. Отправить ответ\"></button>\n      <button type=\"button\" aria-label=\"Шаг 3. Прочитать разбор\"></button>\n      <button type=\"button\" aria-label=\"Шаг 4. Уточнить ответ\"></button>\n    </div>\n  </div>\n</section>\n";
const current=tpl.content.firstElementChild;
// Reserve the full scroll area before the browser follows #steps or #launch.
try {
  old.replaceWith(current);
(() => {
 'use strict';
 const story = document.querySelector('#steps.ns-story');
 if (!story || story.dataset.ready) return;
 const root = story.querySelector('.ns-demo');
 const q = s => root.querySelector(s);
 const stage=q('.ns-stage'), phone=q('.ns-phone'), toggle=q('.ns-toggle');
 const notes=[...root.querySelectorAll('.ns-notes li')], status=q('.ns-current');
 const pages=q('.ns-pages'), dots=[...pages.querySelectorAll('button')];
 const day=q('.ns-day'), panel=q('.ns-panel'), pick=q('.ns-pick'), ask=q('.ns-ask');
 const first=q('.ns-first'), review=q('.ns-review'), last=q('.ns-fixed');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const lastIndex=notes.length-1;
 const sat=x=>Math.min(1,Math.max(0,x));
 const px=n=>n.toFixed(2)+'px';
 let active=-1, mobile=false, bottom=0, place=0, h={};
 const intro='№ 19. Покажите на примерах три функции семьи.\n1. По выходным семья Орловых катается на лыжах.\n2. Мама утешила Олю после неудачи на олимпиаде.\n3. ';
 const answer='Семья учит ребёнка правилам поведения.';
 const correction='Папа научил Мишу уступать место пожилым. В автобусе Миша сам уступил место бабушке.';
 first.firstElementChild.textContent=intro+answer;
 last.firstElementChild.textContent=intro+correction;
 for(const el of root.querySelectorAll('.ns-out time'))el.insertAdjacentHTML('beforeend','<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l4 4 8-8M8 9l1 1 8-8"/></svg>');
 const probe=document.createElement('span');
 probe.className='ns-vh';
 probe.setAttribute('aria-hidden','true');
 root.append(probe);
 let widthAtLast=0, stableHeight=0;
 function layout() {
   const w=root.clientWidth;
   if (!w) return;
   widthAtLast=w;
   stableHeight=probe.offsetHeight || innerHeight;
   const wide=w>=540 && (stableHeight<535 || (w<880 && w>stableHeight));
   mobile=w<880 || wide;
   const head=parseFloat(getComputedStyle(root).getPropertyValue('--headroom')) || 80;
   const foot=pages.offsetHeight;
   const available=Math.max(200,stableHeight-head-(wide?10:foot));
   const width=wide?Math.min(1000,w):mobile?Math.max(368,Math.min(w,444)):Math.min(1440,Math.max(1180,w));
   const scale=wide?1:Math.min(mobile?1.12:1.13,w/width,available/(mobile?520:760));
   const room=available/scale;
   let base=mobile?Math.min(.874,(width-67)/402):1;
   const fit=mobile && !wide && room<202+628*base;
   stage.style.width=px(width);
   stage.classList.toggle('ns-compact',mobile);
   stage.classList.toggle('ns-narrow',!mobile&&width<1330);
   stage.classList.toggle('ns-fit',fit);
   stage.classList.toggle('ns-wideview',wide);
   stage.classList.toggle('ns-short',fit && room<600);
   let top=124;
   if (wide) {
     top=15;
     base=Math.min(.79,(room-top)/645,(width-310)/448);
     const area=Math.min(860,width-44);
     const pad=(width-area)/2, device=base*442;
     stage.style.setProperty('--text-left',px(pad));
     stage.style.setProperty('--text-width',px(Math.min(390,area-device-27)));
     stage.style.setProperty('--phone-center',px(width-pad-device/2));
     pages.style.left='calc(50% - '+px(width/2-pad-Math.min(390,area-device-27)/2)+')';
   } else {
     pages.style.left='';
     if (mobile) {
       // Always measure the longest caption so that the device never jumps.
       top=Math.max(...notes.map(el=>el.offsetTop+el.offsetHeight))+(fit?31:40);
       base=Math.min(base,(room-top)/645);
     }
   }
   const height=wide?room:mobile?top+645*base:760;
   const extra=Math.max(0,available-height*scale);
   stage.style.height=px(height);
   stage.style.top=px(head+extra*.5);
   stage.style.transform='scale('+scale+') translateX(-50%)';
   phone.style.transform='translateY('+top+'px) scale('+base+')';
   const depth=(height-top)/base;
   phone.style.setProperty('--active-height',px(depth));
   bottom=Math.min(620,depth-16);
   place=Math.max(118,Math.min(153,Math.floor(bottom-136-pick.offsetHeight)));
   h={ask:136+ask.offsetHeight,first:first.offsetHeight,review:review.offsetHeight,last:last.offsetHeight};
 }
 // Share a single moving stack. The seven-pixel gaps are preserved at every
 // point of the transition, including when the reader changes direction.
 const thread=q('.ns-thread');
 const pieces=[day,panel,pick,ask,first,review,last];
 const move=y=>'translate3d(0,'+px(y)+',0)';
 function showChat(n,instant) {
   const firstTop=h.ask+7;
   const reviewTop=firstTop+h.first+7;
   const lastTop=reviewTop+h.review+7;
   const offset=[place,Math.min(place,bottom-h.first-firstTop),
     bottom-h.review-reviewTop,bottom-h.last-lastTop][n];
   const positions=[-32,0,0,0,firstTop,reviewTop,lastTop];
   const on=[n===0,n<2,n===0,n===1,n===1||n===2,n>=2,n===3];
   const animate=!instant && !motion.matches && thread.animate && thread.getAnimations;
   const jump=Math.abs(n-active)>1;
   const oldY=getComputedStyle(thread).transform;
   const previous=pieces.map(el=>Number(getComputedStyle(el).opacity));
   const ease='cubic-bezier(.25,.66,.24,1)';
   const stop=el=>el.getAnimations?.().forEach(a=>a.cancel());
   stop(thread);
   thread.style.transform=move(offset);
   if(animate) {
     if(jump) {
       // An explicit jump should never fast-forward through unrelated steps.
       thread.animate([{opacity:0,transform:move(offset+10)},{opacity:1,transform:move(offset)}],
                      {duration:405,easing:ease});
     } else {
       thread.animate([{transform:oldY},{transform:move(offset)}],
                      {duration:690,easing:ease});
     }
   }
   pieces.forEach((el,i)=>{
     stop(el);
     el.style.transform=move(positions[i]);
     el.style.visibility=on[i]?'visible':'hidden';
     el.style.opacity=on[i]?'1':'0';
     if(!animate || jump || previous[i]===Number(on[i]))return;
     const swap=el===pick || el===ask;
     const delay=on[i]?(el===first && active===0?215:swap?155:80):0;
     const duration=on[i]?440:swap || el===first && n===0?155:335;
     el.animate([{opacity:previous[i],visibility:'visible'},
                 {opacity:Number(on[i]),visibility:'visible'}],
                {delay,duration,easing:'ease-in-out',fill:'backwards'});
   });
 }
 function show(n,instant=false) {
   if(n===active && !instant)return;
   showChat(n,instant || active<0);
   const changed=active!==n;
   active=n;
   story.dataset.step=String(n+1);
   notes.forEach((li,i)=>{
     const button=li.querySelector('button');
     const visible=mobile ? i===n : i<=n;
     for(const el of [li,dots[i]]) {
       if(i===n) el.setAttribute('aria-current','step');
       else el.removeAttribute('aria-current');
     }
     if((mobile||!visible)&&button===document.activeElement) dots[n].focus({preventScroll:true});
     li.setAttribute('aria-hidden',String(!visible));
     button.disabled=mobile || !visible;
     button.tabIndex=button.disabled?-1:0;
   });
   if(changed)status.textContent='Шаг '+(n+1)+' из 4. '+notes[n].querySelector('button').textContent;
   toggle.setAttribute('aria-label',n<lastIndex?'Следующий шаг, '+notes[n+1].querySelector('button').textContent.toLowerCase():
     story.nextElementSibling?'Дальше, к запуску':'К первому шагу');
 }
 let queued=0,pinned=false,progress=0;
 const range=()=>Math.max(1,story.offsetHeight-root.offsetHeight);
 const pos=()=>story.getBoundingClientRect().top;
 function update(){
   queued=0;
   const resized=root.clientWidth!==widthAtLast || (probe.offsetHeight||innerHeight)!==stableHeight;
   const keep=pinned && resized && !document.hidden && (!window.visualViewport||visualViewport.scale<=1.01);
   if(resized)layout();
   const travel=range();
   if(keep)window.scrollBy({top:pos()+progress*travel,behavior:'instant'});
   const y=-pos();
   const approaching=y < -root.clientHeight*.60;
   if(story.classList.contains('ns-approach')!==approaching)story.classList.toggle('ns-approach',approaching);
   progress=sat(y/travel);
   pinned=y>=-1 && y<=travel+1;
   let index=Math.min(lastIndex,Math.floor(progress*notes.length));
   // A few pixels of trackpad rebound should not re-trigger the previous step.
   if(index===active-1 && active*travel/notes.length-y<12)index=active;
   const instant=resized || document.hidden || active<0 || !pinned;
   if(active!==index || resized)show(index,instant);
 }
 function queue(){if(!queued)queued=requestAnimationFrame(update)}
 function navigate(index){
   const next=index>lastIndex;
   const at=next?story.offsetHeight:range()*(index+.5)/notes.length;
   // While pinned the camera is still. Go straight to the chosen message.
   window.scrollBy({top:pos()+at,behavior:motion.matches||(!next&&(pinned||Math.abs(pos())<24))?'instant':'smooth'});
 }
 notes.forEach((li,i)=>li.querySelector('button').addEventListener('click',()=>navigate(i)));
 dots.forEach((dot,i)=>dot.addEventListener('click',()=>navigate(i)));
 toggle.addEventListener('click',()=>navigate(active===lastIndex&&!story.nextElementSibling?0:active+1));
 root.addEventListener('keydown',e=>{
   if(e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return;
   if(e.key!=='ArrowRight' && e.key!=='ArrowLeft')return;
   e.preventDefault();
   const next=Math.min(lastIndex,Math.max(0,active+(e.key==='ArrowRight'?1:-1)));
   if(pages.contains(e.target))dots[next].focus({preventScroll:true});
   navigate(next);
 });
 motion.addEventListener('change',()=>show(active,true));
 addEventListener('scroll',queue,{passive:true});
 addEventListener('resize',queue,{passive:true});
 addEventListener('pageshow',queue);
 document.addEventListener('visibilitychange',queue);
 const observer=new ResizeObserver(queue);
 observer.observe(probe);
 observer.observe(root);
 update();
 story.dataset.ready='true';
 document.fonts.ready.then(()=>{layout();show(active,true);queue()});
})();

} catch(error) {
  if(current.isConnected)current.replaceWith(old);
  styles.remove();
  console.warn('Оставлен статичный пример проверки.',error);
}
})();
