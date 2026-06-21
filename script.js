function sleep(ms){
    return new Promise(resolve => setTimeout(resolve, ms));
}

function generateArray(){

    let size = parseInt(document.getElementById("arraySize").value);

    let arr = [];

    for(let i=0;i<size;i++){
        arr.push(Math.floor(Math.random()*100));
    }

    arr.sort((a,b)=>a-b);

    document.getElementById("arrayInput").value =
    arr.join(",");
}

function toggleDarkMode(){
    document.body.classList.toggle("dark-mode");
}

function displayArray(arr,mid=-1,low=-1,high=-1,found=-1){

    let container =
    document.getElementById("arrayContainer");

    let pointerContainer =
    document.getElementById("pointerContainer");

    container.innerHTML = "";
    pointerContainer.innerHTML = "";

    arr.forEach((value,index)=>{

        let pointer =
        document.createElement("div");

        pointer.classList.add("pointer");

        let text = "";

        if(index===low) text += "L ";
        if(index===mid) text += "M ";
        if(index===high) text += "H";

        pointer.innerText = text;

        pointerContainer.appendChild(pointer);

        let box =
        document.createElement("div");

        box.classList.add("box");

        box.innerText = value;

        if(low!=-1 && high!=-1){

            if(index<low || index>high){
                box.classList.add("removed");
            }
        }

        if(index===mid){
            box.classList.add("mid");
        }

        if(index===found){
            box.classList.remove("mid");
            box.classList.add("found");
        }

        container.appendChild(box);
    });
}

function addLog(message){

    let log =
    document.getElementById("logContainer");

    let div =
    document.createElement("div");

    div.classList.add("log-item");

    div.innerText = message;

    log.appendChild(div);
}

function addHistory(target,result){

    let history =
    document.getElementById("historyList");

    let li =
    document.createElement("li");

    li.innerText =
    target + " → " + result;

    history.prepend(li);
}

function calculateLinear(arr,target){

    let count = 0;

    for(let i=0;i<arr.length;i++){

        count++;

        if(arr[i] === target){
            break;
        }
    }

    document.getElementById("linearComp")
    .innerText = count;

    let binary =
    parseInt(
        document.getElementById("binaryComp")
        .innerText
    );

    if(binary < count){

        document.getElementById("winner")
        .innerText =
        "Winner : Binary Search 🚀";

    }else if(binary > count){

        document.getElementById("winner")
        .innerText =
        "Winner : Linear Search";

    }else{

        document.getElementById("winner")
        .innerText =
        "Winner : Tie";
    }
}

async function startSearch(){

    let input =
    document.getElementById("arrayInput")
    .value
    .trim();

    if(input===""){
        alert("Generate or Enter Array");
        return;
    }

    let target =
    Number(
        document.getElementById("targetInput")
        .value
    );

    if(isNaN(target)){
        alert("Enter Target Value");
        return;
    }

    document.getElementById("logContainer")
    .innerHTML = "";

    let arr =
    input.split(",").map(Number);

    let low = 0;
    let high = arr.length - 1;

    let comparisons = 0;
    let steps = 0;

    let startTime =
    performance.now();

    while(low <= high){

        let mid =
        Math.floor((low+high)/2);

        comparisons++;
        steps++;

        document.getElementById("comparisons")
        .innerText = comparisons;

        document.getElementById("binaryComp")
        .innerText = comparisons;

        document.getElementById("steps")
        .innerText = steps;

        displayArray(
            arr,
            mid,
            low,
            high
        );

        addLog(
            "Checking " + arr[mid]
        );

        document.getElementById("stepInfo")
        .innerText =
        "Checking Middle Element : "
        + arr[mid];

        await sleep(1000);

        if(arr[mid]===target){

            displayArray(
                arr,
                -1,
                low,
                high,
                mid
            );

            let endTime =
            performance.now();

            document.getElementById(
                "executionTime"
            ).innerText =
            (endTime-startTime).toFixed(2)
            + " ms";

            document.getElementById(
                "result"
            ).innerText =
            "FOUND";

            addHistory(
                target,
                "Found"
            );

            calculateLinear(
                arr,
                target
            );

            return;
        }

        if(target < arr[mid]){

            addLog(
                target +
                " < " +
                arr[mid] +
                " Move Left"
            );

            high = mid - 1;
        }
        else{

            addLog(
                target +
                " > " +
                arr[mid] +
                " Move Right"
            );

            low = mid + 1;
        }
    }

    let endTime =
    performance.now();

    document.getElementById(
        "executionTime"
    ).innerText =
    (endTime-startTime).toFixed(2)
    + " ms";

    document.getElementById(
        "result"
    ).innerText =
    "NOT FOUND";

    addHistory(
        target,
        "Not Found"
    );

    calculateLinear(
        arr,
        target
    );
}

function resetApp(){

    document.getElementById("arrayInput")
    .value = "";

    document.getElementById("targetInput")
    .value = "";

    document.getElementById("arrayContainer")
    .innerHTML = "";

    document.getElementById("pointerContainer")
    .innerHTML = "";

    document.getElementById("stepInfo")
    .innerHTML = "";

    document.getElementById("logContainer")
    .innerHTML = "";

    document.getElementById("comparisons")
    .innerText = "0";

    document.getElementById("steps")
    .innerText = "0";

    document.getElementById("executionTime")
    .innerText = "0 ms";

    document.getElementById("result")
    .innerText = "-";

    document.getElementById("linearComp")
    .innerText = "0";

    document.getElementById("binaryComp")
    .innerText = "0";

    document.getElementById("winner")
    .innerText = "Winner : -";
}