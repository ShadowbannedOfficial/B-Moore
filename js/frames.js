var FRAMES = [
  { img:"img/frames/f05-transaction-black.jpg", thumb:"img/frames/thumb/f05-transaction-black.jpg", title:"Transaction", alt:"Transaction, a black-and-white photograph of a nude torso in an ornate black gothic frame." },
  { img:"img/frames/f12-hard-pill-to-swallow-black.jpg?v=20261129", thumb:"img/frames/thumb/f12-hard-pill-to-swallow-black.jpg?v=20261129", title:"Hard Pill to Swallow", alt:"Hard Pill to Swallow, a close-up of red lips and white teeth biting a stamped white pill, in an ornate black glitter frame." },
  { img:"img/frames/f11-with-the-wind-black.jpg?v=20261129", thumb:"img/frames/thumb/f11-with-the-wind-black.jpg?v=20261129", title:"With the Wind", alt:"With the Wind, a woman leaning out of a yellow sports car against streaking city lights, in a black frame." },
  { img:"img/frames/f10-glitz-gold.jpg?v=20261129", thumb:"img/frames/thumb/f10-glitz-gold.jpg?v=20261129", title:"Glitz", alt:"Glitz, a woman with gold glitter covering her face and tongue, in an ornate gold glitter frame." },
  { img:"img/frames/f13-crucified-black.jpg?v=20261129", thumb:"img/frames/thumb/f13-crucified-black.jpg?v=20261129", title:"Crucified", alt:"Crucified, a woman's face revealed by a cross-shaped beam of light in darkness, in an ornate black glitter frame." },
  { img:"img/frames/f14-hospitality-silver.jpg?v=20261129", thumb:"img/frames/thumb/f14-hospitality-silver.jpg?v=20261129", title:"Hospitality", alt:"Hospitality, a jeweled hand pinching white powder from a gold urn against a pink background, in a silver glitter frame." },
  { img:"img/frames/f06-femme-fatale.jpg?v=20261128", thumb:"img/frames/thumb/f06-femme-fatale.jpg?v=20261128", title:"Femme Fatale", alt:"Femme Fatale, a black-and-white portrait of a woman with long blonde hair and dark lipstick, one hand in her hair, in a black glitter frame with red paint dripping down one side." },
  { img:"img/frames/f01-flower-gold.jpg?v=20261128", thumb:"img/frames/thumb/f01-flower-gold.jpg?v=20261128", title:"Flower", alt:"Flower, a woman among deep red roses holding a rose to her lips, in an ornate gold frame." },
  { img:"img/frames/f02-up-in-smoke-red.jpg?v=20261128", thumb:"img/frames/thumb/f02-up-in-smoke-red.jpg?v=20261128", title:"Up in Smoke", alt:"Up in Smoke, a black-and-white close-up of a woman with dark lipstick and smoke rising past her face, in a bright red ornate frame." },
  { img:"img/frames/f03-hospitality-silver.jpg?v=20261128", thumb:"img/frames/thumb/f03-hospitality-silver.jpg?v=20261128", title:"Hospitality", alt:"Hospitality, a jeweled hand pinching white powder from a gold urn against a pink background, in a silver glitter frame." },
  { img:"img/frames/f08-ski-mask-neon.jpg?v=20261128", thumb:"img/frames/thumb/f08-ski-mask-neon.jpg?v=20261128", title:"Ski Mask", alt:"Ski Mask, a woman in a black mask and pearls behind red neon letters reading One Way or Another, in an ornate black frame." },
  { img:"img/frames/f09-up-in-smoke-neon.jpg", thumb:"img/frames/thumb/f09-up-in-smoke-neon.jpg", title:"Up in Smoke", alt:"Up in Smoke, a black-and-white close-up of a woman with smoke rising past her face, overlaid with a pink neon triangle, in a slim black frame." }
];

(function(){
  var box = document.getElementById("fviewer");
  var stage = document.getElementById("fstage");
  var hero = document.getElementById("fhero");
  var capT = document.getElementById("fcap-title");
  var capF = document.getElementById("fcap-frame");
  var counter = document.getElementById("fcounter");
  var strip = document.getElementById("fstrip");
  var i = 0;

  FRAMES.forEach(function(f, n){
    var b = document.createElement("button");
    b.type = "button";
    b.setAttribute("role","tab");
    b.setAttribute("aria-label", f.title);
    var t = document.createElement("img");
    t.src = f.thumb;
    t.alt = "";
    t.loading = "lazy";
    t.decoding = "async";
    b.appendChild(t);
    b.addEventListener("click", function(){ show(n, true); });
    strip.appendChild(b);
  });
  var buttons = strip.querySelectorAll("button");

  function show(n, scroll){
    i = (n + FRAMES.length) % FRAMES.length;
    var f = FRAMES[i];
    hero.src = f.img;
    hero.alt = f.alt;
    capT.textContent = f.title;
    if (capF){ capF.textContent = ""; capF.style.display = "none"; }
    counter.textContent = (i + 1) + " / " + FRAMES.length;
    for (var k = 0; k < buttons.length; k++){
      buttons[k].classList.toggle("on", k === i);
      buttons[k].setAttribute("aria-selected", k === i ? "true" : "false");
    }
    if (scroll && buttons[i]){
      var b = buttons[i];
      var left = b.offsetLeft - strip.clientWidth / 2 + b.offsetWidth / 2;
      strip.scrollTo({ left: left, behavior: "smooth" });
    }
    var nx = new Image(); nx.src = FRAMES[(i + 1) % FRAMES.length].img;
  }

  document.getElementById("fprev").addEventListener("click", function(){ show(i - 1, true); });
  document.getElementById("fnext").addEventListener("click", function(){ show(i + 1, true); });

  box.addEventListener("keydown", function(e){
    if (e.key === "ArrowLeft"){ show(i - 1, true); e.preventDefault(); }
    else if (e.key === "ArrowRight"){ show(i + 1, true); e.preventDefault(); }
  });

  var x0 = null, y0 = null;
  stage.addEventListener("touchstart", function(e){
    x0 = e.touches[0].clientX; y0 = e.touches[0].clientY;
  }, { passive: true });
  stage.addEventListener("touchend", function(e){
    if (x0 === null) return;
    var dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)){ show(dx < 0 ? i + 1 : i - 1, true); }
    x0 = null;
  });

  show(0, false);
})();
