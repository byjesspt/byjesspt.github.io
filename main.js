const lang = document.getElementById('lang');
const translated = [...document.querySelectorAll('[data-en]')];
const original = translated.map(el=>el.innerHTML);
const imageAlts = [...document.querySelectorAll('[data-alt-en]')].map(img=>[img,img.alt]);
const originalTitle=document.title;
let en=false;
function setLanguage(value){
 en=value;
 translated.forEach((element,i)=>{if(en)element.textContent=element.dataset.en;else element.innerHTML=original[i];});
 imageAlts.forEach(([img,alt])=>img.alt=en?img.dataset.altEn:alt);
 document.documentElement.lang=en?'en':'pt-PT';
 document.title=en?document.body.dataset.enTitle:originalTitle;
 lang.textContent=en?'PT':'EN';
 lang.setAttribute('aria-pressed',String(en));
 lang.setAttribute('aria-label',en?'Versão portuguesa':'English version');
 document.querySelectorAll('[data-zoom]').forEach(button=>button.setAttribute('aria-label',(en?'Enlarge: ':'Ampliar: ')+(en?button.dataset.captionEn:button.dataset.caption)));
 try{localStorage.setItem('jess-portfolio-language',en?'en':'pt')}catch{}
}
lang.addEventListener('click',()=>setLanguage(!en));
try{setLanguage(localStorage.getItem('jess-portfolio-language')==='en')}catch{setLanguage(false)}
const dialog=document.getElementById('gallery'),galleryImage=document.getElementById('gallery-image'),caption=document.getElementById('gallery-caption'),close=document.getElementById('close-gallery');
document.querySelectorAll('[data-zoom]').forEach(button=>button.addEventListener('click',()=>{
  galleryImage.src=button.dataset.zoom;
  galleryImage.alt=en?button.dataset.captionEn:button.dataset.caption;
  caption.textContent=galleryImage.alt;
  dialog.showModal();
}));
close.addEventListener('click',()=>dialog.close());
dialog.addEventListener('click',event=>{if(event.target===dialog)dialog.close()});
dialog.addEventListener('close',()=>galleryImage.removeAttribute('src'));
document.querySelectorAll('img:not(#gallery-image)').forEach(img=>{
 const fallback=()=>{const parent=img.parentElement;if(!parent.classList.contains('broken-image')){parent.classList.add('broken-image');const message=document.createElement('span');message.textContent=img.alt;parent.appendChild(message)}};
 img.addEventListener('error',fallback);
 if(img.complete&&!img.naturalWidth)fallback();
});

 document.querySelectorAll('video').forEach(video=>{const message=video.closest('figure').querySelector('.video-error');const failed=()=>{message.hidden=false};video.addEventListener('error',failed);video.querySelectorAll('source').forEach(source=>source.addEventListener('error',failed));video.addEventListener('loadedmetadata',()=>{message.hidden=true});});
