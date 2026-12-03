(function(){
var root=document.documentElement,saved=null;
try{saved=localStorage.getItem('theme')}catch(e){}
if(saved)root.setAttribute('data-theme',saved);
var t=document.getElementById('themeBtn');
function label(){t.textContent=root.getAttribute('data-theme')==='dark'?'Ашық режим':'Қараңғы режим'}
if(t){label();t.onclick=function(){var d=root.getAttribute('data-theme')==='dark'?'light':'dark';root.setAttribute('data-theme',d);try{localStorage.setItem('theme',d)}catch(e){}label()}}
var m=document.getElementById('menuBtn'),n=document.getElementById('nav');
if(m)m.onclick=function(){var o=n.classList.toggle('open');m.setAttribute('aria-expanded',o)};
var f=document.getElementById('contactForm');
if(f)f.addEventListener('submit',function(e){
e.preventDefault();var ok=true;
function chk(id,cond,msg){var el=document.getElementById(id);var er=document.getElementById(id+'Err');er.textContent=cond(el.value.trim())?'':msg;if(er.textContent)ok=false}
chk('name',function(v){return v.length>=2},'Атыңызды жазыңыз (кемінде 2 таңба).');
chk('email',function(v){return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)},'Электрондық пошта дұрыс емес. Мысалы: name@mail.kz');
chk('msg',function(v){return v.length>=10},'Хабарлама кемінде 10 таңбадан тұруы керек.');
var r=document.getElementById('result');
if(ok){r.textContent='Рақмет! Хабарламаңыз тексерілді. Бұл демонстрациялық форма, деректер серверге жіберілмейді.';r.className='ok';f.reset()}else{r.textContent='';}
});
})();
