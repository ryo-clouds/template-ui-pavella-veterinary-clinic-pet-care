document.querySelectorAll("img[src]").forEach(function(i){var u=(window.PAVELLA_PHOTOS||{})[i.getAttribute("src")];if(u)i.src=u;});
if(window.PAVELLA&&window.PAVELLA.vets){window.PAVELLA.vets.forEach(function(v){var u=(window.PAVELLA_PHOTOS||{})[v.img];if(u)v.img=u;});}
