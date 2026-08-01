/* ===========================
   STARS
=========================== */

const stars = document.getElementById("stars");

for(let i=0;i<120;i++){

    const star=document.createElement("div");

    star.className="star";

    star.style.left=Math.random()*100+"%";

    star.style.top=Math.random()*100+"%";

    star.style.animationDelay=Math.random()*3+"s";

    star.style.opacity=Math.random();

    stars.appendChild(star);

}/* ===========================
   LEAVES
=========================== */

const leaves=document.getElementById("leaves");

for(let i=0;i<10;i++){

    const leaf=document.createElement("div");

    leaf.className="leaf";

    leaf.innerHTML="🍃";

    leaf.style.left=Math.random()*100+"%";

    leaf.style.animationDuration=(8+Math.random()*8)+"s";

    leaf.style.animationDelay=Math.random()*10+"s";

    leaf.style.fontSize=(18+Math.random()*18)+"px";

    leaves.appendChild(leaf);

}