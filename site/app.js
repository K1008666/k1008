(function(){
  document.getElementById('year').textContent=new Date().getFullYear();
  function mb(n){return n>=1e9?(n/1e9).toFixed(2)+' GB':(n/1e6).toFixed(1)+' MB'}
  function card(f){
    var d=document.createElement('article');d.className='dl';
    d.innerHTML='<div><h3></h3><p class="meta"></p></div><a class="btn" download></a><p class="hash"></p>';
    d.querySelector('h3').textContent=f.title;
    d.querySelector('.meta').textContent='版本 '+f.version+' · '+f.platform+' · '+(f.size?mb(f.size):'');
    var a=d.querySelector('a');a.href=f.url;a.textContent='下载 '+f.label;a.setAttribute('download',f.file);
    d.querySelector('.hash').textContent='SHA-256 '+(f.sha256||'');
    return d;
  }
  fetch('releases.json',{cache:'no-cache'}).then(function(r){return r.json()}).then(function(db){
    var g=document.getElementById('game-cards'),t=document.getElementById('tool-cards');
    db.games.forEach(function(f){g.appendChild(card(f))});
    db.tools.forEach(function(f){t.appendChild(card(f))});
    document.querySelectorAll('[data-v]').forEach(function(n){n.textContent=db.versions[n.dataset.v]||n.textContent});
  }).catch(function(){
    document.getElementById('game-cards').textContent='下载列表暂时无法载入，请刷新页面。';
  });
  document.querySelectorAll('.copy').forEach(function(b){
    b.addEventListener('click',function(){
      (navigator.clipboard?navigator.clipboard.writeText(b.dataset.copy):Promise.reject()).then(function(){b.textContent='已复制'},function(){b.textContent='请手动复制'});
    });
  });
})();
