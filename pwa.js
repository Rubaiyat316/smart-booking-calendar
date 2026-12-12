(() => {
  const status = document.getElementById('appStatus');
  const button = document.getElementById('installApp');
  const dialog = document.getElementById('installDialog');
  let prompt = null, ready = false;
  function update() {
    status.classList.toggle('ready', ready);
    status.textContent = ready ? (navigator.onLine ? 'Offline access ready' : 'Offline mode · bookings saved locally') : (navigator.onLine ? 'Offline access not ready' : 'Offline access unavailable');
  }
  function installed(){return matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;}
  if(installed()) button.hidden = true;
  window.addEventListener('beforeinstallprompt', e => { e.preventDefault(); prompt = e; });
  window.addEventListener('appinstalled', () => { prompt = null; button.hidden = true; });
  button.addEventListener('click', async () => {
    if(prompt){const p=prompt;prompt=null;try{await p.prompt();await p.userChoice;}catch(e){dialog.showModal();}}
    else dialog.showModal();
  });
  document.getElementById('closeInstall').onclick=()=>dialog.close();
  window.addEventListener('online', update);window.addEventListener('offline', update);
  if('serviceWorker' in navigator && window.isSecureContext){
    navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{ready=true;update();}).catch(()=>update());
  } else update();
  if(!window.isSecureContext || location.protocol==='file:') document.getElementById('installHelp').textContent='First publish the app files to an HTTPS website. Then open that address in Chrome and select Install app from its menu.';
})();