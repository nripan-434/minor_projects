let arr=JSON.parse(localStorage.getItem('arr'))||[]
let amount=document.getElementById('amount')
let from=document.getElementById('from')
let to=document.getElementById('to')
let convertbtn=document.getElementById('convert')
let result=document.getElementById('result')
convertbtn.addEventListener('click',conversion)
function display(){

    fetch(`https://api.frankfurter.dev/v1/latest`)
    .then(res=>res.json())
    .then(data=>{
        let currencies = Object.keys(data.rates)
        currencies.forEach((x) => {
            from.innerHTML += `
                <option value=${x}>${x}</option>
            `
            from.value='INR'
            to.innerHTML += `
                <option value=${x}>${x}</option>
            `
            to.value="USD"
        })
    })
}

display()

function conversion(){
    if(from.value==""||to.value==""){
        return alert("choose currency type")
    }
    else if(amount.value==""){
        return alert("enter amount")
    }
    else if(from.value==to.value){
        return result.innerText=`No change`
    }
    

    fetch(`https://api.frankfurter.dev/v1/latest?amount=${amount.value}&from=${from.value}&to=${to.value}`)
    .then(res=>res.json())
    .then(data=>{
        console.log(data);
        
        let resultcurrencies = Object.values(data.rates)
        result.innerText=`${resultcurrencies} ${to.value}`
        store(resultcurrencies,to.value)
    })

}
function store(result,currencytype){
    let obj={
        id:Date.now(),
        result:result,
        currencytype:currencytype


    }
    arr.push(obj)
    localStorage.setItem('arr',JSON.stringify(arr))
}