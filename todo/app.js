let details=JSON.parse(localStorage.getItem('details'))||[]
let addbtn=document.getElementById('addbtn')
let data=document.getElementById('data')
let result=document.getElementById('result')
let filtereddetails=[...details]
addbtn.addEventListener('click',add)
function add(){
    
    let obj={
        id:Date.now(),
        remainder:data.value
    }
    details.push(obj)
    updatestorage()
    render()
}

function updatestorage(){
    localStorage.setItem('details',JSON.stringify(details))
}
function render(){
    result.innerHTML=''
    filtereddetails.forEach(x => {
       
        result.innerHTML+=`
    <tr>
            <td onclick="display()">${x.remainder}</td>
            <td><button   onclick="deleteop(${x.id})">delete</button></td>
        </tr>

    `
    });

    
} 
render()
function deleteop(id){
    
    filtereddetails=details.filter(x=>x.id!==id)
    details=filtereddetails
    updatestorage()
    
    render()

}

function display(){


    
}