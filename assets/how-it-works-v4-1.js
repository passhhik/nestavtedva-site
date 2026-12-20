// Не ставьте 2! · Как это работает · v4.1
(() => {
'use strict';
const old=document.querySelector('section.steps#steps');
if(!old||!window.ResizeObserver||!window.IntersectionObserver||!Array.prototype.findLastIndex)return;
const styles=document.createElement('style');
styles.textContent=".ns-demo,.ns-demo *{box-sizing:border-box}\n.ns-demo{position:relative;overflow-anchor:none;overflow:hidden;height:810px;color:white;background:#1f2021;font:400 18px/1.35 Plex,Arial,sans-serif;-webkit-font-smoothing:antialiased;text-align:left;isolation:isolate}\n.ns-stage{position:absolute;width:1440px;height:810px;top:0;left:50%;margin:0;transform-origin:top left;overflow:hidden}\n.ns-demo :is(button,h2,h3,ol,p,li){margin:0;padding:0;color:inherit;background:transparent;border:0;font:inherit;list-style:none}\n.ns-demo h2{position:absolute;top:52px;width:100%;text-align:center}\n.ns-demo h2 img{display:block;width:auto;height:38.4px;margin:auto}\n.ns-demo .ns-lead{position:absolute;top:107px;color:#e2e2e5;width:100%;text-align:center}\n.ns-notes li{position:absolute;width:298px;will-change:transform,opacity}\n.ns-notes li:nth-child(odd){left:8.8%}.ns-notes li:nth-child(even){right:7.7%}\n.ns-notes li:nth-child(1){top:224px}.ns-notes li:nth-child(2){top:307px}\n.ns-notes li:nth-child(3){top:530px}.ns-notes li:nth-child(4){top:597px}\n.ns-notes h3{display:block;font:500 25px/1.28 Plex,Arial,sans-serif;letter-spacing:-.24px}\n.ns-notes p{display:block;color:#e4e4e6;font-size:18px;line-height:1.415;text-wrap:pretty;margin-top:12px;max-width:276px}\n.ns-phone{position:absolute;left:50%;top:0;margin-left:-201px;width:402px;height:874px;transform-origin:201px 0;color:#101010;font:400 17px/21px -apple-system,BlinkMacSystemFont,\"Helvetica Neue\",Arial,sans-serif;letter-spacing:-.36px;text-align:left}\n.ns-glass{position:absolute;inset:0;border-radius:68px;overflow:hidden;background:#a1bb99 url(\"assets/steps-wall-v4.webp\") 50% 50% / cover no-repeat;isolation:isolate}\n.ns-bezel{position:absolute;pointer-events:none;max-width:none;inset:-23px auto auto -24px;width:450px;height:920px}\n.ns-phone .ns-toggle{position:absolute;inset:0;width:402px;height:874px;cursor:pointer;touch-action:manipulation;outline:0;border-radius:68px;-webkit-tap-highlight-color:transparent}\n.ns-phone .ns-toggle:focus-visible{outline:2px solid white;outline-offset:19px}\n.ns-a11y{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden;white-space:nowrap}\n.ns-top{position:absolute;inset:0 0 auto;height:126px}\n.ns-status,.ns-bar{display:flex;align-items:center;font-size:17px;line-height:22px;font-weight:600;letter-spacing:.1px;justify-content:space-between}\n.ns-status{position:absolute;top:21px;left:52px;right:31px;height:22px;gap:6px;letter-spacing:-.2px;font-family:system-ui,-apple-system,Arial,sans-serif}\n.ns-status span{flex:1}\n.ns-status img{height:13px;width:auto;display:block}\n.ns-status img:last-child{width:27px}\n.ns-bar{position:absolute;top:62px;left:16px;right:16px;height:44px}\n.ns-peer,.ns-back,.ns-attach,.ns-input,.ns-send{border-radius:29px;display:flex;justify-content:center;align-items:center;background:#ffffffe0;box-shadow:inset 0 0 0 .7px #fffd,inset 0 1px 2px #fff,0 4px 17px #1924210f;backdrop-filter:blur(13px) saturate(1.45);-webkit-backdrop-filter:blur(13px) saturate(1.45)}\n.ns-back{width:59px;height:44px;gap:3px}\n.ns-back span{display:inline-block;width:18px;border-radius:18px;color:white;background:#111;text-align:center;font:500 13px/18px -apple-system,BlinkMacSystemFont,Arial,sans-serif}\n.ns-bar .ns-pic{display:block;border-radius:50%;height:44px;width:44px;object-fit:cover;border:1.5px solid #fff9}\n.ns-peer{position:absolute;left:50%;transform:translateX(-50%);flex-direction:column;min-width:134px;height:44px;padding:4px 16px;font-size:16px;letter-spacing:-.26px;line-height:19px}\n.ns-peer b{font-weight:600}\n.ns-peer small{color:#747579;font-size:12px;font-weight:400;line-height:15px;letter-spacing:0}\n.ns-chat{position:absolute;inset:0;overflow:hidden;mask-image:linear-gradient(to bottom,transparent 58px,rgba(0,0,0,.1) 90px,black 122px);-webkit-mask-image:linear-gradient(to bottom,transparent 58px,rgba(0,0,0,.1) 90px,black 122px)}\n.ns-thread{position:absolute;inset:0}\n.ns-thread>*{position:absolute;top:0;left:12px;width:312px;transform-origin:6% 96%}\n.ns-thread .ns-day{left:50%;width:max-content;margin-left:-39px;padding:2px 11px 3px;border-radius:16px;color:#fff;background:#263f295c;font:500 13px/18px -apple-system,BlinkMacSystemFont,Arial,sans-serif;letter-spacing:-.14px}\n.ns-cover{display:block;width:312px;height:136px;object-fit:cover;border-radius:16px 16px 0 0}\n.ns-panel>div{position:absolute;top:136px;width:100%;left:0;transform-origin:50% 0}\n.ns-msg{padding:5.5px 11px 6px;background:#fff;border-radius:16px 16px 16px 5px;color:#080808;box-shadow:0 .6px .6px #0001;letter-spacing:-.38px;line-height:21px;white-space:pre-wrap;overflow-wrap:break-word}\n.ns-panel .ns-msg{border-radius:0 0 16px 5px}\n.ns-thread .ns-out{left:auto;right:12px;transform-origin:96% 95%;border-radius:16px 16px 5px 16px;background:#effedd;width:fit-content;max-width:312px}\n.ns-panel .ns-msg,.ns-review .ns-msg{position:relative}\n.ns-msg:before{content:'';position:absolute;left:-5.5px;bottom:0;width:13.6px;height:32px;background:url(\"assets/tail.svg\") bottom/100% no-repeat}\n.ns-out:before{left:auto;right:-5.5px;transform:scaleX(-1);background-image:url(\"assets/tail-alt.svg\")}\n.ns-msg:after{content:\"\";display:block;clear:both}\n.ns-break{display:block;height:11px}\n.ns-msg time{display:inline-flex;align-items:center;gap:3px;color:#8b8b8e;float:right;font-size:11px;line-height:14px;letter-spacing:.04px;font-variant-numeric:tabular-nums;margin:8px -1px -2px 7px}\n.ns-out time{color:#519545}.ns-out svg{width:16px;height:11px}\n.ns-menu{display:grid;grid-template-columns:1fr;gap:3px;margin-top:3px}\n.ns-menu div{height:42px;line-height:42px;font-size:16px;font-weight:500;letter-spacing:-.23px;text-align:center;background:#33473985;color:white;border-radius:8px;box-shadow:inset 0 0 0 .5px #ffffff38}\n.ns-menu .ns-blue{background:#208beb}\n.ns-app{position:relative}.ns-app svg{position:absolute;right:6px;top:6px}\n.ns-grid{grid-template-columns:repeat(3,1fr)}\n.ns-grid .ns-wide{grid-column:span 3}\n.ns-menu div:last-child{border-radius:8px 8px 15px 15px}\n.ns-deck{position:absolute;top:0;left:0;width:100%;height:auto}\n.ns-compose{position:absolute;left:14px;right:14px;bottom:calc(100% + 7px);display:flex;gap:6px;align-items:flex-end}\n.ns-attach,.ns-send{position:relative;width:42px;height:42px;flex-shrink:0}\n.ns-compose svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round;flex-shrink:0}\n.ns-send svg{position:absolute}.ns-send .ns-arrow{stroke:white;stroke-width:2.4}\n.ns-input{flex:1;min-width:0;min-height:42px;display:block;border-radius:21px;font-size:17px;line-height:21px;padding:10px 12px 11px 12px;background:#fffefef2;position:relative}\n.ns-input .ns-sticker{position:absolute;bottom:10px;right:10px;width:21px;height:21px;opacity:.63}\n.ns-scroll{display:block;overflow:hidden;width:100%;white-space:pre-wrap;overflow-wrap:break-word}\n.ns-scroll i{display:inline-block;margin-left:0;width:2px;height:20px;vertical-align:-4px;background:#0789fa;border-radius:2px}\n.ns-empty{position:absolute;top:10px;left:12px;color:#999ca0}\n.ns-paste{position:absolute;left:60px;bottom:calc(100% + 62px);padding:10px 19px;line-height:21px;font-size:16px;border-radius:15px;transform-origin:center bottom;background:#fdfdfdf7;box-shadow:0 5px 35px #25253233,0 1px 5px #0001}\n.ns-paste:after{content:\"\";position:absolute;left:45%;bottom:-7px;border-top:8px solid #fdfdfdf7;border-right:9px solid transparent;border-left:9px solid transparent}\n.ns-keyboard{height:322px;background:linear-gradient(#e9ecf0,#d9dee4);border-radius:22px 22px 0 0;box-shadow:inset 0 1px 1px #fff8;padding:11px 4px 0}\n.ns-keyboard>div{display:flex;justify-content:center;gap:5px;margin-bottom:10px}\n.ns-keyboard span{display:grid;place-items:center;background:#fff;min-width:0;flex:1;height:43px;border-radius:8px;box-shadow:0 1px 1px #0002;font-size:23px;line-height:1}\n.ns-keyboard .ns-fn{background:#cbd0d9;font-size:17px;flex:1.4}\n.ns-keyboard .ns-space{flex:4.7;font-size:16px}\n.ns-keyboard .ns-hit{background:#adb4bc;transform:translateY(1px)}\n.ns-tap{position:absolute;left:0;top:0;margin:-16px 0 0 -16px;width:32px;height:32px;border-radius:100%;background:#15181c45;border:2px solid #ffffffdd;box-shadow:0 1px 5px #12192435;pointer-events:none}\n.ns-narrow .ns-notes li{width:265px}\n.ns-narrow .ns-notes h3{font-size:23px}\n.ns-narrow .ns-notes li:nth-child(odd){left:4.5%}.ns-narrow .ns-notes li:nth-child(even){right:4%}\n.ns-compact h2{top:29px}.ns-compact h2 img{height:27px}\n.ns-compact .ns-lead{top:69px;font-size:15.5px}\n.ns-compact .ns-notes li:nth-child(n){top:119px;left:24px;right:24px;width:auto;text-align:left;max-width:400px;margin:auto}\n.ns-compact .ns-notes h3{font-size:21px;line-height:1.24;letter-spacing:-.25px}\n.ns-compact .ns-notes p{font-size:16px;line-height:1.35;margin-top:7px;max-width:none;color:#ececef}\n\n/* Keep the phone's text metrics stable on rotation. */\n.ns-demo{-webkit-text-size-adjust:100%;text-size-adjust:100%}\n.ns-demo .ns-vh{position:absolute;height:100vh;height:100svh;width:0;visibility:hidden;pointer-events:none}\n.ns-fit h2{top:17px}\n.ns-fit h2 img{height:25px}\n.ns-fit .ns-lead{position:absolute;clip-path:inset(100%);height:1px;width:1px;overflow:hidden}\n.ns-fit .ns-notes li:nth-child(n){top:60px;left:20px;right:20px}\n.ns-fit .ns-notes h3{font-size:20px}\n.ns-fit .ns-notes p{font-size:15.5px;line-height:1.32;margin-top:5px}\n.ns-short h2{top:12px}\n.ns-short h2 img{height:22px}\n.ns-short .ns-notes li:nth-child(n){top:46px;left:16px;right:16px}\n.ns-short .ns-notes h3{font-size:19px}\n.ns-short .ns-notes p{font-size:14.5px;line-height:1.28;margin-top:4px}\n.ns-wideview h2,.ns-wideview .ns-lead,.ns-wideview .ns-notes li:nth-child(n){left:var(--text-left);width:var(--text-width);margin:0;text-align:left;right:auto}\n.ns-wideview h2{top:calc(50% - 114px)}\n.ns-wideview h2 img{max-width:100%;height:auto;width:257px;margin:0}\n.ns-wideview .ns-lead{top:calc(50% - 75px);font-size:15px;line-height:1.3}\n.ns-wideview .ns-notes li:nth-child(n){top:calc(50% - 3px)}\n.ns-wideview .ns-notes h3{font-size:21px}\n.ns-wideview .ns-notes p{font-size:16px;margin-top:7px}\n.ns-wideview .ns-phone{left:var(--phone-center)}\n";
document.head.append(styles);
const tpl=document.createElement('template');
tpl.innerHTML="<section class=\"ns-demo\" data-showreel=\"v4\" id=\"steps\" aria-label=\"Как работает проверка в Telegram\">\n  <div class=\"ns-stage\">\n    <h2><img src=\"assets/title-how.svg\" alt=\"Как это работает\"></h2>\n    <p class=\"ns-lead\">Пример проверки задания № 19 в Telegram</p>\n    <ol class=\"ns-notes\" aria-hidden=\"true\">\n      <li><h3>Выбираешь задание</h3><p>Нажми «Проверить ответ» и выбери номер задания из второй части ЕГЭ.</p></li>\n      <li><h3>Отправляешь ответ</h3><p>Пришли условие и ответ одним сообщением. Можно набрать текст или прикрепить фото.</p></li>\n      <li><h3>Получаешь разбор</h3><p>Бот объясняет, за что ты получил два балла и чего не хватает для третьего.</p></li>\n      <li><h3>Уточняешь ответ</h3><p>Добавь детали. Чему папа научил Мишу? Как Миша поступил в автобусе?</p></li>\n    </ol>\n    <div class=\"ns-phone\">\n      <div class=\"ns-glass\" aria-hidden=\"true\">\n        <div class=\"ns-chat\">\n          <div class=\"ns-thread\">\n            <div class=\"ns-day\">Сегодня</div>\n            <div class=\"ns-panel\">\n              <img src=\"assets/steps-menu-v4.webp\" width=\"1032\" height=\"456\" alt=\"\" class=\"ns-cover\">\n              <div class=\"ns-home\">\n                <div class=\"ns-msg\">Что разберём сегодня?<span class=\"ns-break\"></span>ЕГЭ по обществознанию · задания № 17–25<br>Пришли ответ на проверку, посмотри образец или реши задание из банка.<time>9:41</time></div>\n                <div class=\"ns-menu\"><div class=\"ns-blue\">Проверить ответ</div><div>Эталонный ответ</div><div>Тренировка</div><div class=\"ns-blue ns-app\">Открыть тренажёр<svg viewBox=\"0 0 16 16\" width=\"13\" height=\"13\" fill=\"none\" stroke=\"white\" stroke-width=\"1.45\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M7 3H4a2 2 0 0 0-2 2v7a2 2 0 0 0 2 2h7a2 2 0 0 0 2-2V9M8 8l6-6M9 2h5v5\"/></svg></div></div>\n              </div>\n              <div class=\"ns-pick\">\n                <div class=\"ns-msg\">Проверить ответ<span class=\"ns-break\"></span>Выбери номер задания или пришли условие и ответ текстом, на фото или в альбоме.<time>9:41</time></div>\n                <div class=\"ns-menu ns-grid\"><div>№ 17</div><div>№ 18</div><div>№ 19</div><div>№ 20</div><div>№ 21</div><div>№ 22</div><div>№ 23</div><div>№ 24</div><div>№ 25</div><div class=\"ns-wide ns-blue\">Проверить всю работу</div><div class=\"ns-wide\">‹ К режимам</div></div>\n              </div>\n              <div class=\"ns-ask\">\n                <div class=\"ns-msg\">Проверить ответ · № 19<span class=\"ns-break\"></span>Пришли условие и ответ к № 19 текстом или на фото.<time>9:41</time></div>\n                <div class=\"ns-menu\"><div>Сменить номер</div><div>‹ К режимам</div></div>\n              </div>\n            </div>\n            <div class=\"ns-msg ns-out ns-first\"><span></span><time>9:41</time></div>\n\n            <div class=\"ns-review\">\n              <div class=\"ns-msg\">Задание № 19 — 2 из 3 баллов<span class=\"ns-break\"></span>Первые два примера подходят. В третьем названа функция семьи, но нет примера из жизни.<span class=\"ns-break\"></span>Как исправить<br>• Покажи, чему родители научили ребёнка и как он сам это применил.<span class=\"ns-break\"></span>Кейс № 1<br>Для отзыва укажи этот номер.<time>9:41</time></div>\n              <div class=\"ns-menu\"><div>‹ К режимам</div></div>\n            </div>\n            <div class=\"ns-msg ns-out ns-fixed\"><span></span><time>9:41</time></div>\n          </div>\n        </div>\n        <div class=\"ns-top\">\n          <div class=\"ns-status\"><span>9:41</span><img src=\"assets/cellular.svg\" alt=\"\"><img src=\"assets/wifi.svg\" alt=\"\"><img src=\"assets/battery.svg\" alt=\"\"></div>\n          <div class=\"ns-bar\"><div class=\"ns-back\"><svg width=\"20\" height=\"20\" viewBox=\"0 0 24 24\"><path d=\"M16 2L6 12 16 22\" stroke=\"currentColor\" fill=\"none\" stroke-width=\"2.35\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg><span>8</span></div>\n            <div class=\"ns-peer\"><b>Не ставьте 2!</b><small>бот</small></div><img class=\"ns-pic\" src=\"assets/steps-bot-v4.jpg\" alt=\"\">\n          </div>\n        </div>\n        <div class=\"ns-deck\">\n          <div class=\"ns-compose\">\n            <div class=\"ns-attach\"><svg viewBox=\"0 0 24 24\"><path d=\"M18.5 12l-7.2 7.4a6.1 6.1 0 0 1-8.6-8.6L11 2.6a4.5 4.5 0 0 1 6.4 6.3L9.6 16.7a2.6 2.6 0 0 1-3.7-3.7L13 6\"/></svg></div>\n            <div class=\"ns-input\"><div class=\"ns-scroll\"><span class=\"ns-words\"></span><i></i></div><div class=\"ns-empty\">Сообщение</div><svg class=\"ns-sticker\" viewBox=\"0 0 24 24\"><path d=\"M21 13A9 9 0 1 1 11 3L21 13ZM11 3q-1 6 2 8t8 2\"/></svg></div>\n            <div class=\"ns-send\"><svg class=\"ns-mic\" viewBox=\"0 0 24 24\"><path d=\"M8.2 6a3.8 3.8 0 0 1 7.6 0v6a3.8 3.8 0 0 1-7.6 0Z M5 11v1a7 7 0 0 0 14 0v-1M12 19v4\"/></svg><svg class=\"ns-arrow\" viewBox=\"0 0 24 24\"><path d=\"M12 20V4m-7 7 7-7 7 7\"/></svg></div>\n          </div>\n          <div class=\"ns-paste\">Вставить</div>\n          <div class=\"ns-keyboard\"></div>\n        </div>\n        <div class=\"ns-tap\"></div>\n      </div>\n      <img class=\"ns-bezel\" alt=\"\" src=\"assets/phone.png\">\n      <button class=\"ns-toggle\" type=\"button\" aria-label=\"Поставить демонстрацию на паузу\" aria-describedby=\"ns-help\"></button>\n    </div>\n    <p class=\"ns-a11y\">Ученик выбирает задание № 19, отправляет условие и три примера функций семьи. За два конкретных примера он получает два балла из трёх. По совету бота ученик уточняет третий пример. Папа научил Мишу уступать место пожилым, и Миша сам уступил место бабушке в автобусе.</p>\n    <span class=\"ns-a11y\" id=\"ns-help\">Нажмите на телефон для паузы и продолжения. Стрелки вправо и влево переключают шаги.</span>\n  </div>\n</section>\n";
const current=tpl.content.firstElementChild;
// Keep the readable static section in place until its replacement can render.
const load=new IntersectionObserver(async ([entry])=>{
  if(!entry.isIntersecting)return;
  load.disconnect();
  const urls=[...current.querySelectorAll('img')].map(img=>img.getAttribute('src'));
  urls.push('assets/steps-wall-v4.webp');
  const preload=[...new Set(urls)].map(src=>{
    const image=new Image();
    image.fetchPriority=entry.intersectionRatio>0?'high':'auto';
    image.src=src;
    return image;
  });
  try{
    await Promise.all(preload.map(image=>image.decode()));
    if(!old.isConnected)return;
    old.replaceWith(current);
    current.classList.add('ns-loaded');
(() => {
 'use strict';
 const root=document.querySelector('.ns-demo');
 if(!root||root.nsPlayer)return;
 const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const stage=q('.ns-stage'),phone=q('.ns-phone'),screen=q('.ns-glass'),toggle=q('.ns-toggle');
 const notes=all('.ns-notes li').map(el=>[el,el.querySelector('h3'),el.querySelector('p')]);
 const day=q('.ns-day'),panel=q('.ns-panel'),home=q('.ns-home'),pick=q('.ns-pick'),ask=q('.ns-ask');
 const first=q('.ns-first'),review=q('.ns-review'),last=q('.ns-fixed'),deck=q('.ns-deck'),paste=q('.ns-paste');
 const mic=q('.ns-mic'),arrow=q('.ns-arrow'),send=q('.ns-send'),tap=q('.ns-tap'),keys=q('.ns-keyboard');
 const field=q('.ns-input'),scroll=q('.ns-scroll'),words=q('.ns-words'),caret=q('.ns-scroll i'),empty=q('.ns-empty'),sticker=q('.ns-sticker');
 const compose=q('.ns-compose');
 const homeButton=q('.ns-home .ns-menu div'),numberButton=q('.ns-grid div:nth-child(3)');
 const motion=matchMedia('(prefers-reduced-motion: reduce)');
 const duration=30.4,starts=[0,5.08,11.98,18.05],stills=[3.61,10.96,15.14,26.86];
 let manualPause=false,paused=motion.matches,visible=false,exporting=false,frozen=false,active=-1;
 let t=paused?stills[0]:0,raf=0,previous=0,mobile=false,base=1,pressKey;
 let bottom=610,keyboardTop=570,place=153;
 const sat=x=>Math.min(1,Math.max(0,x)),mix=(a,b,k)=>a+(b-a)*k;
 const part=(x,a,b)=>sat((x-a)/(b-a));
 const smooth=x=>x*x*x*(x*(6*x-15)+10);
 const wave=(a,b)=>smooth(part(t,a,b));
 const enter=(a,b)=>1-Math.pow(1-part(t,a,b),4);
 const px=n=>n.toFixed(3)+'px';
 function pose(el,opacity,x=0,y=0,scale=1){
    const s=el.style;
    if(opacity<=.0001){if(!s.visibility)s.visibility='hidden';return}
    if(s.visibility)s.visibility='';
    s.opacity=String(Math.min(opacity,1).toFixed(4));
    s.transform='translate3d('+px(x)+','+px(y)+',0)'+(scale===1?'':' scale('+scale.toFixed(5)+')');
 }
 const intro='№ 19. Покажите на примерах три функции семьи.\n1. По выходным семья Орловых катается на лыжах.\n2. Мама утешила Олю после неудачи на олимпиаде.\n3. ';
 const answer='Семья учит ребёнка правилам поведения.';
 const correction='Папа научил Мишу уступать место пожилым. В автобусе Миша сам уступил место бабушке.';
 first.firstElementChild.textContent=intro+answer;
 last.firstElementChild.textContent=intro+correction;
 for(const el of all('.ns-out time'))el.insertAdjacentHTML('beforeend','<svg viewBox="0 0 18 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M1 6l4 4 8-8M8 9l1 1 8-8"/></svg>');
 const keyMap=new Map();
 for(const row of ['йцукенгшщзхъ','фывапролджэ','⇧ячсмитьбю⌫',['123','пробел','ввод']]){
   const line=document.createElement('div');
   for(const ch of row){
     const key=document.createElement('span');
     if(ch==='пробел')key.className='ns-space';
     else if(ch.length>1||!/[а-я]/.test(ch))key.className='ns-fn';
     key.textContent=ch;keyMap.set(ch==='пробел'?' ':ch,key);
     line.append(key);
   }
   keys.append(line);
 }
 // Measure every line with the real input width and font once, outside playback.
 function prepare(value,a,b){
    const chars=[...value], costs=chars.map((ch,i)=> (/[.,]/.test(ch)?3.9:ch===' '?1.45:1)+.14*Math.sin(i*12.934));
    const total=costs.reduce((x,y)=>x+y,0);
    const rack=document.createElement('div');
    rack.style.cssText='position:absolute;visibility:hidden;left:0;top:0;width:'+scroll.clientWidth+'px;pointer-events:none';
    const frames=[],rows=[];
    let sum=0;
    for(let i=0;i<=chars.length;i++){
      const str=intro+value.slice(0,i);
      const row=scroll.cloneNode(true);
      row.style.height='auto';
      row.firstElementChild.textContent=str;
      rack.append(row);rows.push(row);
      frames.push({str,at:i?a+(b-a)*sum/total:a-.32});
      sum+=costs[i]||0;
    }
    screen.append(rack);
    frames.forEach((f,i)=>f.height=rows[i].offsetHeight);
    rack.remove();return frames;
 }
 let h={},one,two,measuredWidth,reflowText=true;
 const sizeProbe=document.createElement('span');
 sizeProbe.className='ns-vh';
 sizeProbe.setAttribute('aria-hidden','true');
 root.append(sizeProbe);
 let widthAtLast=0,stableHeight=0;
 function layout(){
    const w=root.clientWidth;if(!w)return;
    if(w!==widthAtLast||!stableHeight)stableHeight=sizeProbe.offsetHeight||innerHeight;
    widthAtLast=w;
    const wide=!exporting&&w>=540&&w<=1000&&stableHeight<530;
    mobile=exporting?w===1080:w<880||wide;
    const width=wide?w:mobile?Math.max(368,Math.min(w,444)):Math.min(1440,Math.max(1180,w));
    const scale=exporting?(mobile?30/13:4/3):Math.min(mobile?1.12:1.13,w/width);
    const room=(stableHeight-15)/scale;
    base=mobile?Math.min(.874,(width-67)/402):1;
    const fit=mobile&&!exporting&&!wide&&room<243+665*base;
    stage.style.width=px(width);
    stage.classList.toggle('ns-compact',mobile);stage.classList.toggle('ns-narrow',!mobile&&width<1330);
    stage.classList.toggle('ns-fit',fit);stage.classList.toggle('ns-wideview',wide);
    const short=fit&&room<607;
    stage.classList.toggle('ns-short',short);
    let top=mobile?243:176;
    if(fit){
       top=Math.max(...notes.map(([el])=>el.offsetTop+el.offsetHeight))+(short?27:34);
       base=Math.min(base,Math.max(.595,(room-top)/665));
    }
    if(wide){
       top=18;
       base=Math.max(.43,Math.min(.74,(room-top)/665));
       const area=Math.min(860,width-2*Math.max(24,(width-660)*.25));
       const pad=(width-area)/2,device=base*442;
       stage.style.setProperty('--text-left',px(pad));
       stage.style.setProperty('--text-width',px(Math.min(390,area-device-27)));
       stage.style.setProperty('--phone-center',px(width-pad-device/2));
    }
    const height=exporting?(mobile?832:810):(mobile?Math.round(top+665*base):810);
    root.style.height=px(height*scale);
    stage.style.height=px(height);
    stage.style.transform='scale('+scale+') translateX(-50%)';
    const depth=(height-top)/base;
    phone.style.transform='translateY('+top+'px) scale('+base+')';
    bottom=Math.min(626,depth-22);
    keyboardTop=Math.round(depth-(mobile?112:59));
    const maxMenu=136+Math.max(home.offsetHeight,pick.offsetHeight);
    place=Math.max(117,Math.min(153,Math.floor(depth-maxMenu-12)));
    h={input:scroll.clientWidth,ask:136+ask.offsetHeight,first:first.offsetHeight,review:review.offsetHeight,last:last.offsetHeight};
    if(!one||h.input!==measuredWidth||reflowText){
       one=prepare(answer,7.36,9.12);
       two=prepare(correction,20.05,23.96);
       measuredWidth=h.input;reflowText=false;
    }
    active=-1;
    paint(t);
 }
 function captions(){
   let current=starts.findLastIndex(a=>t>=a);
   for(let i=0;i<notes.length;i++){
      const [el,title,body]=notes[i],a=starts[i],b=starts[i+1]||duration-.28;
      const arrive=i===0?1:wave(a,a+.35);
      const outgoing=wave(b-.37,b-.01);
      const loop=wave(duration-.70,duration-.29);
      const pre= i===0 ? wave(duration-.38,duration-.035):0;
      const alpha=mobile?arrive*(1-outgoing)+pre:arrive*(1-.30*outgoing)*(1-loop)+pre;
      if(current!==active)el.setAttribute('aria-hidden',String(mobile&&current!==i));
      pose(el,alpha,0,mobile?-8*outgoing*(1-pre):0);
      if(!alpha)continue;
      const top=i===0?1:enter(a,a+.66);
      const bodyIn=i===0?1:enter(a+.115,a+.83);
      pose(title,1,0,24*(1-top));
      pose(body,bodyIn,0,23*(1-bodyIn));
   }
   active=current;
 }
 function typing(){
   const second=t>15,rows=second?two:one,insert=second?19.68:6.96,finish=second?24.48:9.55;
   const content=wave(insert,insert+.24)*(1-wave(finish,finish+.16));
   
   const expanded=enter(insert,insert+.34)*(1-wave(finish+.03,finish+.35));
   let index=Math.max(0,rows.findLastIndex(f=>t>=f.at));
   const row=rows[index];
   const str=t>=insert&&t<finish+.23?row.str:'';
   if(str!==words.textContent)words.textContent=str;
   const lineHeight=21,max=6*lineHeight;
   const fieldHeight=mix(lineHeight,Math.min(max,row.height),expanded);
   scroll.style.height=px(fieldHeight);
   // Each new line rolls the preceding one away over 100 ms.
   const before=rows[index-1],change=before?row.height-before.height:0;
   if(str)scroll.scrollTop=Math.max(0,row.height-fieldHeight-change*(1-enter(row.at,row.at+.105)));
   words.style.opacity=String(content);
   pose(empty,1-wave(insert-.1,insert+.02)+wave(finish+.18,finish+.33));
   pose(sticker,.56*(1-expanded));
   pose(caret,t>insert-.94&&t<finish?1:0);
   pose(mic,1-content);
   pose(arrow,content);
   send.style.backgroundColor='rgb('+[255-247*content,255-120*content,255].join(',')+')';
   send.style.boxShadow=content>.58?'none':'';
   if(pressKey)pressKey.classList.remove('ns-hit');
   pressKey=null;
   if(index>0&&t-row.at<.055){
      pressKey=keyMap.get(str.slice(-1).toLowerCase());if(pressKey)pressKey.classList.add('ns-hit');
   }
   const pop=wave(insert-.66,insert-.47)*(1-wave(insert-.02,insert+.11));
   pose(paste,pop,0,6*(1-pop));
   return fieldHeight+21;
 }
 function touches(){
    const taps=[[2.18,homeButton],[4.32,numberButton],[6.02,field],[6.94,paste],[9.55,send],[18.79,field],[19.66,paste],[24.48,send]];
    const selected=taps.find(([a])=>t>=a-.19&&t<a+.29);
    for(const el of [homeButton,numberButton,send]){el.style.transform='';el.style.filter=''}
    if(!selected){pose(tap,0);return}
    const [a,el]=selected;
    const down=wave(a-.14,a)-wave(a+.04,a+.22);
    if(el!==field&&el!==paste){
       el.style.filter='brightness('+(1-.16*down)+')';
    }
    const rect=el.getBoundingClientRect(),R=screen.getBoundingClientRect(),z=R.width/402;
    const alpha=wave(a-.19,a-.04)*(1-wave(a+.025,a+.27));
    pose(tap,alpha,(rect.left-R.left+rect.width*(el===field?.21:.50))/z,(rect.top-R.top+rect.height*.5)/z,1-.13*down);
 }
 function paint(time){
    t=time;captions();
    const typing1=wave(5.37,5.95)-wave(9.58,10.19);
    const typing2=wave(18.14,18.72)-wave(24.51,25.12);
    const open=typing1+typing2;
    const kbY=mix(848,keyboardTop,open);
    const inputHeight=typing();
    pose(deck,1,0,kbY);
    const send1=wave(9.54,10.08),send2=wave(24.46,25.01);
    const flip1=wave(2.22,2.43),flip2=wave(4.37,4.58);
    const fadeEnd=wave(duration-.64,duration-.20);
    const reset=wave(duration-.47,duration-.04);
    const r=wave(11.90,12.5);
    const startOfBubble=rows=>keyboardTop-7-21-Math.min(126,rows[rows.length-1].height);
    const kbTop=kbY-inputHeight-14;
    const finalFirst=Math.min(place+h.ask+7,bottom-h.first);
    const gradeY=bottom-h.review;

    // Keep consecutive messages in the same scrolling stack through both sends.
    const tuck=wave(6.31,6.52)-wave(6.9,7.16)+wave(19.05,19.28)-wave(19.61,19.87);
    const topLimit=kbTop-43*tuck;
    const firstTop=t<9.54?Math.min(place+h.ask+7,topLimit+7):mix(startOfBubble(one),finalFirst,send1);
    const secondTop=t<24.46?Math.min(gradeY+h.review+7,topLimit+7):mix(startOfBubble(two),bottom-h.last,send2);
    const yReview=mix(firstTop+h.first+7,secondTop-h.review-7,r)-fadeEnd*20;
    const up1=yReview-h.first-7;
    const initialTop=t>duration-.72?place+8*(1-reset):(r?up1:firstTop)-h.ask-7;
    compose.style.opacity=String(1-wave(9.54,9.685)+wave(9.86,10.05)-wave(24.47,24.61)+wave(24.81,25.05));
    pose(day,(1-r+reset)*smooth(part(initialTop,137,151)),0,initialTop-32);
    pose(panel,1-r+reset,0,initialTop);
    pose(home,t>duration-.72?1:1-flip1,0,0);
    pose(pick,wave(2.34,2.56)*(1-flip2),0,0);
    pose(ask,t>duration-.72?0:wave(4.49,4.71),0,0);
    pose(first,wave(9.55,9.78)*(1-wave(18.20,18.63)),mix(-12,0,send1),up1);
    pose(review,wave(11.93,12.16)*(1-fadeEnd),0,yReview+5*(1-enter(11.93,12.54)),1);
    pose(last,wave(24.47,24.71)*(1-fadeEnd),mix(-12,0,send2),secondTop-fadeEnd*20);
    touches();
 }
 // Sleep during reading intervals instead of repainting an unchanged chat.
 const rests=[[0,1.93],[2.65,4.04],[4.75,4.9],[10.23,11.86],[12.89,17.63],[25.18,duration-.75]];
 let timer=0;
 function tick(now){
   if(previous)paint((t+Math.min(.1,(now-previous)/1000))%duration);
   previous=now;
   const rest=rests.find(([a,b])=>t>=a&&t<b-.08);
   if(!rest){raf=requestAnimationFrame(tick);return}
   const since=now,span=rest[1]-t;
   timer=setTimeout(()=>{timer=0;t=rest[1];previous=0;raf=requestAnimationFrame(tick)},span*1000);
   sleeping={since,span,base:t};
 }
 let sleeping=null;
 function sync(){
    if(timer){clearTimeout(timer);timer=0;
      if(sleeping&&!frozen&&t===sleeping.base)t+=Math.min(sleeping.span,(performance.now()-sleeping.since)/1000);
    }
    cancelAnimationFrame(raf);previous=0;
    toggle.setAttribute('aria-label',paused?'Продолжить демонстрацию':'Поставить демонстрацию на паузу');
    toggle.setAttribute('aria-pressed',String(paused));
    if(visible&&!paused&&!document.hidden&&!frozen)raf=requestAnimationFrame(tick);
 }
 toggle.onclick=()=>{manualPause=paused=!paused;sync()};
 toggle.onkeydown=e=>{
    if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
       e.preventDefault();const n=(active+(e.key==='ArrowRight'?1:3))%4;
       paint(paused?stills[n]:starts[n]+.38);sync();
    }
 };
 document.addEventListener('visibilitychange',sync);
 motion.addEventListener('change',()=>{paused=manualPause||motion.matches;if(paused&&!manualPause)paint(stills[Math.max(0,active)]);sync()});
 root.nsPlayer={duration,seek(s){frozen=true;sync();paint(s)},resume(){frozen=false;sync()},setExport(){exporting=true;frozen=true;root.classList.add('ns-export');layout()},get time(){return t},layout};
 // Read the visible chat area, not the height of the title or captions.
 // iOS browser bars can move the viewport without resizing the phone artwork.
 let pending=0;
 function updateView(){
    pending=0;
    if(root.clientWidth!==widthAtLast){
       // A portrait/landscape change also reflows the sections above us.
       // Retain the active demo only. Never chase scrolling or pinch zoom.
       const wasWide=stage.classList.contains('ns-wideview');
       const keep=visible&&!exporting&&!document.hidden&&(!window.visualViewport||window.visualViewport.scale<=1.01);
       reflowText=true;layout();
       if(keep&&wasWide!==stage.classList.contains('ns-wideview')){
          const delta=root.getBoundingClientRect().top-14;
          if(Math.abs(delta)>1)scrollBy({top:delta,behavior:'instant'});
       }
    }
    const view=window.visualViewport;
    const height=view?view.height:innerHeight,y=view?view.offsetTop:0;
    const frame=phone.getBoundingClientRect(),end=Math.min(frame.bottom,root.getBoundingClientRect().bottom);
    const shown=Math.min(y+height,end)-Math.max(y,frame.top);
    const available=Math.min(end-frame.top,height);
    const next=available>0&&shown>=available*(visible ? .72 : .90);
    if(next!==visible){visible=next;sync()}
 }
 function queue(){if(!pending)pending=requestAnimationFrame(updateView)}
 new ResizeObserver(queue).observe(root);
 addEventListener('resize',queue,{passive:true});
 addEventListener('scroll',queue,{passive:true});
 if(window.visualViewport){
    visualViewport.addEventListener('resize',queue,{passive:true});
    visualViewport.addEventListener('scroll',queue,{passive:true});
 }
 layout();sync();updateView();
 document.fonts.ready.then(()=>{reflowText=true;layout();queue()});
})();

  }catch(error){
    if(current.isConnected)current.replaceWith(old);
    styles.remove();
    console.warn('Не удалось загрузить показ проверки. Оставлен статичный пример.',error);
  }
},{rootMargin:'950px 0px'});
load.observe(old);
})();
