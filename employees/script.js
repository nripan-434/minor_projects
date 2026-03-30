let employees=JSON.parse(localStorage.getItem('employees'))||[]
let empname=document.getElementById('name')
let job=document.getElementById('job')
let salary=document.getElementById('salary')
let btn=document.getElementById('btn')
let tablebody=document.getElementById('tablebody')
let searchdata=document.getElementById('searchdata')
let dropdown=document.getElementById('dropdown')
let filteredemployees=[...employees]
dropdown.addEventListener('change',()=>{
    categories(dropdown.value)
})
function categories(value){
    if(value==''){
        filteredemployees=employees
        render()
    }
    else{
        filteredemployees= employees.filter(x=>x.job==value)
        render()
    }
}
let editindex=-1
let editmode=false

btn.addEventListener('click',add)
searchdata.addEventListener('input',()=>{
    search(searchdata.value)
})


function add(event){
    if(!empname.value||!job.value||!salary.value)
    {
        alert("field is empty")
        return
    }
    if(!editmode){
        event.preventDefault()
    let obj={
        id:Date.now(),
        empname:empname.value,
        job:job.value,
        salary:salary.value

    }
    
    employees.push(obj)
    
    empname.value=''
    job.value=''
    salary.value=''
    updatestorage()
   render()
   return
    }
    updateemployee()
}
function updatestorage(){
    localStorage.setItem('employees',JSON.stringify(employees))
}

function render(){
    tablebody.innerHTML=`
     <tr>
                <th>name</th>
                <th>job</th>
                <th>salary</th>
                <th>action</th>
            </tr>
    `
        if(editmode){
            btn.innerText='Update'
        }
        else{
        btn.innerText='Add Employee'
        }
    filteredemployees.forEach(element => {
        tablebody.innerHTML+=`
        <tr>
                <td>${element.empname}</td>
                <td>${element.job}</td>
                <td>${element.salary}</td>
                <td>
                <button class='actionedit' onclick=update(${element.id})>${editindex==element.id?'cancel':'edit'}</button>
                <button class='actiondelete' onclick="deleteemp(${element.id})">delete</button>
                </td>
            </tr>`
    });
    
    
}

function deleteemp(id){
    employees=employees.filter(x=>x.id!==id)
    updatestorage()
    render()

    
}

function update(id){
     
    if(editmode){
    editmode=false
    empname.value=''
    job.value=''
    salary.value=''
    editindex=-1
    render()
   
    return
            
    }
    editmode=true
    editindex=id
    let emp=employees.find(x=>x.id==editindex)
     

    empname.value=emp.empname
    job.value=emp.job
    salary.value=emp.salary
    render()
    updateemployee()
   
    
}
function updateemployee(){
    let emp=employees.find(x=>x.id==editindex)
     let index=employees.indexOf(emp)
    employees[index]={
        ...emp,
        empname:empname.value,
        job:job.value,
        salary:salary.value
    }
    updatestorage()
    render()
}
function search(q){
    
    let query=q.toLowerCase()
    filteredemployees=employees.filter(x=>x.empname.toLowerCase().includes(query)||x.job.toLowerCase().includes(query))
    
    render()

}
