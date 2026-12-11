// Barra de progreso de lectura de bruja/. Archivo aparte para que script-src no necesite 'unsafe-inline'.
(function(){var b=document.getElementById("lecturaBarra");if(!b)return;function u(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;b.style.width=(m>0?h.scrollTop/m*100:0)+"%";}window.addEventListener("scroll",u,{passive:true});window.addEventListener("resize",u);u();})();
