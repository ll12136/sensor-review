(() => {
  const button=document.querySelector('#themeBtn');
  const apply=dark=>{
    document.body.classList.toggle('dark',dark);
    button.setAttribute('aria-pressed',String(dark));
    button.title=dark?'切换到浅色':'切换到深色';
  };
  try{apply(localStorage.getItem('sensorReview.dark')==='1')}catch{apply(false)}
  button.addEventListener('click',()=>{
    const dark=!document.body.classList.contains('dark');
    apply(dark);
    try{localStorage.setItem('sensorReview.dark',dark?'1':'0')}catch{}
  });
})();
