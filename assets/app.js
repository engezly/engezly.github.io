// Engezly offers — tiny gallery switcher. No dependencies.
(function () {
  var hero = document.getElementById('hero');
  if (hero) {
    var thumbs = document.querySelectorAll('.thumb');
    thumbs.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-src');
        var img = btn.querySelector('img');
        if (!src || !img) return;
        hero.src = src;
        hero.alt = img.alt;
        thumbs.forEach(function (b) { b.classList.remove('is-active'); });
        btn.classList.add('is-active');
      });
    });
  }

  // Track outbound clicks to the store so the comparison has real numbers later.
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[href*="engezly.com"]');
    if (!a) return;
    try {
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push({ event: 'store_click', link: a.href });
    } catch (err) { /* no-op */ }
  });
})();

(function(){var f=document.getElementById('order-form');if(!f)return;
f.addEventListener('submit',function(e){e.preventDefault();var st=document.getElementById('order-status'),b=f.querySelector('button[type=submit]');
if(!f.checkValidity()){f.reportValidity();return;}
b.disabled=true;st.className='order-status';st.textContent='جاري الإرسال...';
var o={};new FormData(f).forEach(function(v,k){o[k]=v;});
fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},body:JSON.stringify(o)})
.then(function(r){return r.json();}).then(function(j){if(j.success){st.className='order-status ok';st.textContent='وصلنا طلبك. هنتصل بيك لتأكيد التوفر والتفاصيل قبل أي شحن.';f.reset();}else{throw 0;}})
.catch(function(){st.className='order-status err';st.textContent='حصل خطأ في الإرسال. حاول تاني أو اطلب من المتجر الرسمي.';}).finally(function(){b.disabled=false;});});})();
