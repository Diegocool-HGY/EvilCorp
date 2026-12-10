const params = new URLSearchParams(window.location.search);

const namn = params.get("namn");

const text = document.getElementById("välkommen");

let antalhyrjs = 0
let attbetalajs= 0
let Batmanindex = 0
let Commonindex = 0
let Supportindex = 0
let batmantimmer = null
let commontimmer = null
let supporttimmer = null
const Batman = document.getElementById("batmanSp");
const Common = document.getElementById("commonSp");
const Support = document.getElementById("SupportSp");
const Batindex = document.getElementById("batmanindex");
const Comindex = document.getElementById("commonindex");
const Supindex = document.getElementById("supportindex");
const antalhyr = document.getElementById("Antalhyr");
const attbetala = document.getElementById("Attbetala");
const StopBatman = document.getElementById("StopBatmanSp");
const StopCommon = document.getElementById("StopCommonSp");
const StopSupport = document.getElementById("StopSupportSp");

Batman.addEventListener("click", function () {
    
    antalhyrjs++;
    attbetalajs += 130;
    Batmanindex++;
    update();
    if (batmantimmer === null) {
        batmantimmer = true;
        setInterval(function () {
              console.log("Batman-timer körs!");
            attbetalajs += 15*Batmanindex;
            update();
        }, 60000);
    }

}
);
Common.addEventListener("click", function () {
    antalhyrjs++;
    attbetalajs += 10;
    Commonindex++;
    
    update();
    if (commontimmer === null) {
        commontimmer = true;
        setInterval(function () {
            attbetalajs += 8*Commonindex;
      update() }, 60000);
    }

}
);
Support.addEventListener("click", function () {
    antalhyrjs++;
    attbetalajs += 15;
    Supportindex++;
    
    update();
    if (supporttimmer === null) {
        supporttimmer = true;
        setInterval(function () {
            attbetalajs += 10*Supportindex;
       update() }, 60000);}
});
function update(){
Batindex.textContent =  + Batmanindex;
Comindex.textContent =  + Commonindex;
Supindex.textContent =  + Supportindex;
antalhyr.textContent =  + antalhyrjs;
attbetala.textContent =  + attbetalajs;
}
