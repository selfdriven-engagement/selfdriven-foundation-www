/* selfdriven.foundation — FYI pages: the "More" toggles and tabs carried over from selfdriven.fyi.
   Without this script nothing is hidden: fyi.css only hides collapsed content once .fyi-js is set. */
(function(){
	var root=document.querySelector('.fyi');
	if(!root)return;

	function targetOf(el){
		var sel=el.getAttribute('data-target')||el.getAttribute('data-bs-target')||el.getAttribute('href')||'';
		if(sel.charAt(0)!=='#'||sel.length<2)return null;
		try{return document.getElementById(decodeURIComponent(sel.slice(1)));}catch(e){return null;}
	}
	function onActivate(el,fn){
		el.addEventListener('click',function(e){e.preventDefault();fn();});
		el.addEventListener('keydown',function(e){if(e.key===' '){e.preventDefault();fn();}});
	}

	root.querySelectorAll('[data-toggle="collapse"],[data-bs-toggle="collapse"]').forEach(function(el){
		var t=targetOf(el);
		if(!t)return;
		if(t.id)el.setAttribute('aria-controls',t.id);
		el.setAttribute('aria-expanded',t.classList.contains('show')?'true':'false');
		if(el.tagName!=='BUTTON'&&!el.hasAttribute('role'))el.setAttribute('role','button');
		onActivate(el,function(){
			var open=t.classList.toggle('show');
			el.setAttribute('aria-expanded',open?'true':'false');
		});
	});

	root.querySelectorAll('[data-toggle="tab"],[data-toggle="pill"],[data-bs-toggle="tab"],[data-bs-toggle="pill"]').forEach(function(el){
		var pane=targetOf(el);
		if(!pane)return;
		onActivate(el,function(){
			var nav=el.closest('.nav');
			if(nav)nav.querySelectorAll('.nav-link').forEach(function(l){l.classList.remove('active');l.setAttribute('aria-selected','false');});
			el.classList.add('active');
			el.setAttribute('aria-selected','true');
			if(pane.parentElement)Array.prototype.forEach.call(pane.parentElement.children,function(p){if(p.classList.contains('tab-pane'))p.classList.remove('active','show');});
			pane.classList.add('active','show');
		});
	});

	root.classList.add('fyi-js');
})();
