// Minimal JS to ensure skip-link focuses the main content in all browsers
document.addEventListener('DOMContentLoaded',function(){
  var skip = document.querySelector('.skip-link');
  if(!skip) return;
  skip.addEventListener('click',function(e){
    var target = document.getElementById(this.getAttribute('href').slice(1));
    if(target){
      target.setAttribute('tabindex','-1');
      target.focus();
      target.addEventListener('blur',function(){
        target.removeAttribute('tabindex');
      },{once:true});
    }
  });
  // Basic client-side form remediation for assistive tech
  var form = document.getElementById('contact-form');
  if(form){
    form.addEventListener('submit',function(e){
      e.preventDefault();
      var status = document.getElementById('form-status');
      status.textContent = 'Message sending is disabled in this demo.';
    });
  }
});
