let btn=document.getElementById('btn')
let place=document.getElementById('place')
let div=document.getElementById('div')
let divimg=document.getElementById('divimg')
btn.addEventListener('click',getcoordinates)

function getcoordinates(){
    fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${place.value}`)
    .then((res)=>res.json())
    .then(data=>{
        gettemp(data.results[0].latitude,data.results[0].longitude)
    })
}
// data.current_weather.temperature
function gettemp(lat,long){
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current_weather=True`)
    .then(res=>res.json())
    .then(data=>{if(data.current_weather.temperature>30){
        
       
        document.body.bacckground='https://th.bing.com/th/id/OIP.CNt_OCozLuglPrYg3sL62AHaEI?w=275&h=180&c=7&r=0&o=7&pid=1.7&rm=3'
       div.innerText=data.current_weather.temperature+'degree'
       }
       else{
       
       div.innerText=data.current_weather.temperature+'degree'
       }
    })
}