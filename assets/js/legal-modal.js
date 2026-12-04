(function(){
  if(document.getElementById('coriel-legal-modal')) return;
  const modal=document.createElement('div');
  modal.id='coriel-legal-modal';
  modal.className='legal-modal';
  modal.setAttribute('aria-hidden','true');
  modal.innerHTML='<div class="legal-modal__backdrop" data-legal-close></div><section class="legal-modal__panel" role="dialog" aria-modal="true" aria-label="Documento institucional"><div class="legal-modal__bar"><strong class="legal-modal__title">Documento institucional</strong><button type="button" class="legal-modal__close" aria-label="Fechar documento" data-legal-close>×</button></div><iframe class="legal-modal__frame" title="Documento institucional" src="about:blank"></iframe></section>';
  document.body.appendChild(modal);
  const frame=modal.querySelector('iframe'), title=modal.querySelector('.legal-modal__title');
  let previousFocus=null;
  function close(){modal.classList.remove('is-open');modal.setAttribute('aria-hidden','true');document.body.classList.remove('legal-modal-open');frame.src='about:blank';if(previousFocus)previousFocus.focus();}
  function open(link){previousFocus=link;title.textContent=link.textContent.trim();frame.src=link.getAttribute('data-legal-doc');modal.classList.add('is-open');modal.setAttribute('aria-hidden','false');document.body.classList.add('legal-modal-open');modal.querySelector('.legal-modal__close').focus();}
  document.addEventListener('click',function(e){const link=e.target.closest('[data-legal-doc]');if(link){e.preventDefault();open(link);return;}if(e.target.closest('[data-legal-close]'))close();});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&modal.classList.contains('is-open'))close();});
})();