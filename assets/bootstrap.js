(()=>{let j=null;try{j=JSON.parse(sessionStorage.getItem('fullmarks-join')||'null')}catch(e){}
  const h=location.hash.slice(1).toUpperCase();if(j&&/^[A-Z]{6}$/.test(j.code)&&(!h||h===j.code))join(j.code,j.name,j.junior,j.here);else home()})();

