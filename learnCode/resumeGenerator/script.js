function addNewWEField() {
    //console.log("hi");
    let newNode = document.createElement("textarea");
    newNode.classList.add("form-control");
    newNode.classList.add("weField");
    newNode.classList.add("mt-2");
    newNode.setAttribute("rows",3);
    newNode.setAttribute("placeholder" , "Enter here");
    let weOb = document.getElementById("we");
    let  weAddButton = document.getElementById("weAddButton");

    weOb.insertBefore(newNode ,weAddButton);
}

function addNewAQField(){
    let newNodeA = document.createElement("textarea");
    newNodeA.classList.add("form-control");
    newNodeA.classList.add("eqField");
    newNodeA.classList.add("mt-2");
    newNodeA.setAttribute("rows",3);
    newNodeA.setAttribute("placeholder" , "Enter here");
    let AqOb = document.getElementById("aQ");
    let aqAddButton = document.getElementById("aqAddButton");
    AqOb.insertBefore(newNodeA,aqAddButton);
    
}

//generating cv

function generateCV(){
    //console.log("hfur");
    let nameField = document.getElementById("nameField").value;
    let nameT1 = document.getElementById("nameT1");
    nameT1.innerHTML = nameField;
     
    //direct
    document.getElementById("nameT2").innerHTML= nameField;

    //contact
    document.getElementById("contactT").innerHTML = document.getElementById("Contactfield").value;

    // Address
    document.getElementById("addressT").innerHTML = document.getElementById("addressField").value

    //links
    document.getElementById("fbT").innerHTML = document.getElementById("fbField").value

    document.getElementById("instaT").innerHTML = document.getElementById("insField").value

    document.getElementById("linkedT").innerHTML = document.getElementById("linkedInField").value

    //objective

    document.getElementById("objectiveT").innerHTML = document.getElementById("objectiveField").value

    //work Experiance
    let wes = document.getElementsByClassName("weField");
    let str = ""

    for (let e of wes) {
        str = str + `<li>${e.value}</li>`;

        document.getElementById("weT").innerHTML = str;
    }

    //academic qualification

    let aq = document.getElementsByClassName("eqField");
    let str1 = ""

    for (let e of wes) {
        str1 = str1 + `<li>${e.value}</li>`;

        document.getElementById("aqT").innerHTML = str1;
    }

    // document.getElementById("CV-form").style.display = "none";
    // document.getElementById("cv-template").style.display = "block";

}

// print CV

function printcv(){
   window.printcv();
}

