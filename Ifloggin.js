const params = new URLSearchParams(window.location.search);

const namn = params.get("namn");

const text = document.getElementById("välkommen");

let antalhyrjs = 0
let attbetala = 0
let Batmanindex = 0
let Commonindex = 0
let Supportindex = 0
const Batman = document.getElementById("batmanSp");
const Common = document.getElementById("commonSp");
const Support = document.getElementById("SupportSp");
const Batindex = document.getElementById("batmanindex");
const Comindex = document.getElementById("commonindex");
const Supindex = document.getElementById("supportindex");

Batman.addEventListener("click", function () {
    antalhyrjs++;
    attbetala += 130;
    Batmanindex++;
    update();

}
);
Common.addEventListener("click", function () {
    antalhyrjs++;
    attbetala += 10;
    Commonindex++;
    update();
}
);
Support.addEventListener("click", function () {
    antalhyrjs++;
    attbetala += 15;
    Supportindex++;
    update();
});
function update(){
Batman.textContent =  + Batmanindex;
Comindex.textContent =  + Commonindex;
Supindex.textContent =  + Supportindex;
Antalhyr.textContent =  + antalhyrjs;
Attbetala.textContent =  + attbetala;
}

if (Batmanindex > 0) {
    setInterval(function () {
        attbetala += 15*Batmanindex;
   update() }, 60000);
} else {
    if (Commonindex > 0) {
        setInterval(function () {
            attbetala += 8*Commonindex;
      update() }, 60000);
    }
} if (supportindex > 0) {
        setInterval(function () {
            attbetala += 10*Supportindex;
       update() }, 60000);}
    