const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

    let student =PARAMS.get("customer");
    document.getElementById("greetings").innerText = `Hello, ${student}!`;


    let mouse = PARAMS.get("mouse");
    document.getElementById("mouse").innerText = `Amount Mouse: ${mouse}`;

    let phone = PARAMS.get("phone");
    document.getElementById("phone").innerText = `Amount Phone: ${phone}`;

    let laptop = PARAMS.get("laptop");
    document.getElementById("laptop").innerText = `Amount Laptop: ${laptop}`;

    let computer = PARAMS.get("computer");
    document.getElementById("computer").innerText = `Amount Computer: ${computer}`;

    let charger = PARAMS.get("charger");
    document.getElementById("charger").innerText = `Amount Charger: ${charger}`;

    let smartwatch = PARAMS.get("smartwatch");
    document.getElementById("smartwatch").innerText = `Amount Smart Watch: ${smartwatch}`;

    let given = PARAMS.get("Money");
    document.getElementById("Money").innerText = `Amount: ${Money}`;

    let mousetotal = mouse*400;
    let phonetotal = phone*800;
    let computertotal = computer*2000;
    let laptoptotal = laptop*1500;
    let smartwatchtotal = smartwatch*650;
    let chargertotal = charger*200;

    let total = mousetotal + phonetotal + computertotal + laptoptotal + smartwatchtotal + chargertotal;


    function ProcessData(){
    let all = given - total;
    document.getElementById("Money").innerText = `change: ${all}`;
}

    if (total > given){
        let need = total - given;
        alert(`You need ${need} more!`);
    }

    else{
        ProcessData();
    }




    

