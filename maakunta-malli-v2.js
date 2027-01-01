document.addEventListener('DOMContentLoaded',()=>{
document.querySelectorAll('.ph-exp-card img').forEach(img=>{
 const fallback=()=>{img.closest('.ph-exp-card').classList.add('no-photo');img.remove()};
 img.addEventListener('error',fallback,{once:true});
 if(img.complete&&img.naturalWidth===0)fallback();
});
});
