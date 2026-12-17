/* selfdriven.foundation forms.
   Submitting a form builds an email in the visitor's own mail app, addressed to the
   team (the form's data-mailto), with the subject and body filled in from the fields.
   Nothing is sent until the visitor presses send in their mail app.
   Without JavaScript the form's own mailto: action still opens a plainer draft. */
(function(){
	var forms=document.querySelectorAll('form[data-mailto]');
	Array.prototype.forEach.call(forms,function(form){
		form.addEventListener('submit',function(event){
			event.preventDefault();
			var subject=form.getAttribute('data-subject')||'Website enquiry';
			var intro=form.getAttribute('data-intro');
			var paragraphs=[],lines=[];
			Array.prototype.forEach.call(form.elements,function(field){
				if(!field.name||field.type==='hidden'||field.type==='submit'||field.type==='button')return;
				var value=(field.value||'').trim();
				if(!value)return;
				if(field.tagName==='TEXTAREA'){paragraphs.push(value.replace(/\r?\n/g,'\r\n'));return;}
				lines.push((field.getAttribute('data-label')||field.name)+': '+value);
				if(field.name==='name')subject+=' from '+value;
			});
			var body=[];
			if(intro)body.push(intro);
			body=body.concat(paragraphs);
			if(lines.length)body.push(lines.join('\r\n'));
			var link=document.createElement('a');
			link.href='mailto:'+form.getAttribute('data-mailto')+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body.join('\r\n\r\n'));
			link.hidden=true;
			document.body.appendChild(link);
			link.click();
			document.body.removeChild(link);
			var status=form.querySelector('.form-status');
			if(status)status.hidden=false;
		});
	});
})();
