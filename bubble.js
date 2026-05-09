const colors = ["#00FFAA", "#3A86FF", "#FF3B3B", "#9D4EDD", "#FFD60A", "#00E5FF", "#FF006E", "#8338EC", "#06D6A0", "#F72585"];
document.body.addEventListener('click',(event)=>{
    const newdiv = document.createElement('div');
    let index = Math.floor(Number(Math.random()*10));
    newdiv.id='bubble';
    console.log(event.pageY);
    document.body.appendChild(newdiv);
    let top = event.pageY-100;
    let left = event.pageX-100;
    document.getElementById('bubble').style.marginTop = top+'px';
    document.getElementById('bubble').style.marginLeft = left+'px';
    document.getElementById('bubble').style.height = '200px';
    document.getElementById('bubble').style.width = '200px';
    document.getElementById('bubble').style.animationName = 'growing';
    document.getElementById('bubble').style.accentColor
    document.getElementById('bubble').innerHTML = 'HI';
    document.getElementById('bubble').style.background = colors[index];
    setTimeout(()=>{
        document.getElementById('bubble').style.animationName = '';
    }, 100)
})