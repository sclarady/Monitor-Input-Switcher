document.querySelectorAll(".cmd button").forEach(function(b){b.addEventListener("click",function(){
  var c=b.parentNode.querySelector("code"),say=function(t){b.textContent=t;setTimeout(function(){b.textContent="Copy"},1800)};
  var pick=function(){getSelection().selectAllChildren(c);say("Selected")};
  if(navigator.clipboard)navigator.clipboard.writeText(c.textContent).then(function(){say("Copied")},pick);else pick();
})});
