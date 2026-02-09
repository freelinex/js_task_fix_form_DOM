"use strict";var fields=document.querySelectorAll("form input");fields.forEach(function(e){var t=document.createElement("label");t.className="field-label",t.setAttribute("for",e.id),t.textContent=e.name;var l=e.name.toLowerCase();e.placeholder=l[0].toUpperCase()+l.slice(1),e.before(t)});
//# sourceMappingURL=js_task_fix_form_DOM.b35edc7e.js.map
