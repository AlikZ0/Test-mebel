function openTab(tabNumber, btn){

    document.querySelectorAll('.tab').forEach(tab=>{
        tab.classList.remove('active-tab');
    });

    document.querySelectorAll('.tabs button').forEach(button=>{
        button.classList.remove('active');
    });

    document.getElementById('tab'+tabNumber).classList.add('active-tab');
    btn.classList.add('active');
}

function calcCenter(){

    const line = parseFloat(document.getElementById('lineLength').value);
    const handle = parseFloat(document.getElementById('handleLength').value);

    if(!line || !handle){
        alert("Please enter values");
        return;
    }

    const start = (line - handle) / 2;
    const end = start + handle;

    document.getElementById('result1').innerHTML = `
        Handle start position: <b>${start.toFixed(3)} cm</b><br>
        Handle end position: <b>${end.toFixed(3)} cm</b>
    `;
}

function calcLoops(){

    const length = parseFloat(document.getElementById('rulerLength').value);
    const count = parseInt(document.getElementById('loopsCount').value);

    if(!length || !count || count < 2){
        alert("Enter valid values (minimum 2 loops)");
        return;
    }

    const margin = 10;

    const workArea = length - (margin * 2);

    const distance = workArea / (count - 1);

    let html = `
        Working area: <b>${workArea.toFixed(3)} cm</b><br><br>
    `;

    for(let i=0; i<count; i++){

        const position = margin + (distance * i);

        html += `
            Loop ${i+1}: <b>${position.toFixed(3)} cm</b><br>
        `;
    }

    document.getElementById('result2').innerHTML = html;
}
