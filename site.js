/* Copy email, lightbox, toggles, motion */
(()=>{const d=document,$=s=>d.querySelectorAll(s),id=x=>d.getElementById(x),n=navigator;let g,im,cp,from;
$('.copy-email').forEach(b=>{const k=b.dataset,lv=id(k.status),l=b.textContent,w=(x,y)=>{b.textContent=x;lv.textContent=y};let t;
b.hidden=false;
b.onclick=()=>{const no=()=>{getSelection().selectAllChildren(id(k.select));w(l,`Press ${/Mac|iP/.test(n.userAgent)?'Cmd':'Ctrl'}+C to copy`)};
n.clipboard?n.clipboard.writeText(k.email).then(()=>{w('Copied','Email address copied');clearTimeout(t);t=setTimeout(()=>w(l,''),2500)},no):no()}});
d.addEventListener('click',e=>{const a=e.target.closest?.('a.zoom');
if(!a||!self.HTMLDialogElement||e.button||e.ctrlKey||e.metaKey||e.shiftKey)return;
e.preventDefault();
if(!g){d.body.insertAdjacentHTML('beforeend','<dialog class="lightbox" aria-label="Enlarged image" aria-describedby="lb-cap"><button class="btn btn--secondary lightbox__close">Close</button><img><p class="lightbox__cap" id="lb-cap"></p></dialog>');
g=d.body.lastElementChild;[,im,cp]=g.children;
g.onclick=({target:t})=>{if(t==g||t==g.firstChild)g.close()};
g.onclose=()=>{im.removeAttribute('src');from.focus()}}
from=a;
const c=a.closest('li,figure')?.querySelector('figcaption,.cap'),t=c?.querySelector('.flow__time');
im.src=a.dataset.full2x||a.href;im.alt=a.querySelector('img')?.alt||'';
cp.textContent=a.dataset.cap||(c?(t?t.textContent+'. ':'')+[...c.childNodes].filter(n=>n!=t).map(n=>n.textContent).join('').trim():(a.ariaLabel||'').replace('Enlarge: ',''));
g.showModal();g.firstChild.focus()});
const h=()=>{const el=id(location.hash.slice(1)),x=el?.closest('details');if(x&&!x.open){x.open=true;el.scrollIntoView()}};
h();addEventListener('hashchange',h);
addEventListener('beforeprint',()=>$('details.more').forEach(x=>x.open=true));
if(matchMedia('(prefers-reduced-motion:no-preference)').matches&&self.IntersectionObserver){d.documentElement.classList.add('motion-ok');
const io=new IntersectionObserver(es=>es.forEach(v=>{if(v.isIntersecting){io.unobserve(v.target);setTimeout(()=>v.target.classList.add('is-settled'),250)}}),{threshold:.6});
$('.bars').forEach(b=>io.observe(b))}
})();
