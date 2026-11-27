/* Adaptador web autónomo para las cuatro funciones del host original. */
(function(){
  const KEY='aitoretxea-sociedades-v0-state';
  window.notebookAppApi={
    async getAppState(){try{return JSON.parse(localStorage.getItem(KEY)||'null')}catch(_){return null}},
    async setAppState(state){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(_){}},
    triggerFileDownload({content='',contentType='text/plain',encoding='UTF-8',filename='descarga.txt'}={}){
      const blob=new Blob([content],{type:contentType+';charset='+encoding});const url=URL.createObjectURL(blob);const a=document.createElement('a');a.href=url;a.download=filename;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
    },
    notifyAppReady(){document.documentElement.dataset.appReady='true'}
  };
})();