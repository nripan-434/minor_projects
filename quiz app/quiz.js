let index=0

let question=document.getElementById('question')
let next=document.getElementById('next')
let prev=document.getElementById('prev')
let choices=[]
let options=document.getElementById('options')

let ch =[]
let finalchoices = []
let finaldata = []
let ans=""

function getquestions(){
    fetch('https://the-trivia-api.com/v2/questions')
    .then(res=>res.json())
    .then(data=>{
        finaldata = data
        question.innerText = data[index].question.text
        console.log(data)
         ch = [...data[index].incorrectAnswers,data[index].correctAnswer]
         ans=finaldata[index].correctAnswer
         console.log(ans);
         finalchoices = shuffle(ch)

        finalchoices.forEach((x) => {
             let div=document.createElement('div')
            div.innerText=x
            options.append(div)
                        div.addEventListener('click',()=>{
                            check(x)})
        })
    })
}
next.addEventListener('click',nextqn)
prev.addEventListener('click',prevqn)
function nextqn(){
    options.innerHTML = ''
    index++
 question.innerText = finaldata[index].question.text
        console.log(finaldata)
         ch = [...finaldata[index].incorrectAnswers,finaldata[index].correctAnswer]
         ans=finaldata[index].correctAnswer
          console.log(ans);
         finalchoices = shuffle(ch)

        finalchoices.forEach((x) => {
            let div=document.createElement('div')
            div.innerText=x
            options.append(div)
                        div.addEventListener('click',()=>{
                            check(x)})


            // options.innerHTML += `
            //     <div class="op" onclick=" check(${x.innerText})" >${x}</div>
            // `
        })

}
console.log(ans);
function check(x){
    console.log(x);
    if(x==ans){
        alert('correct')
     return   
    }
    alert('false')
    return

}
function prevqn(){
    options.innerHTML = ''
    index--
   question.innerText = finaldata[index].question.text
        console.log(finaldata)
         ch = [...finaldata[index].incorrectAnswers,finaldata[index].correctAnswer]
         ans=finaldata[index].correctAnswer
         console.log(ans);
         finalchoices = shuffle(ch)

        finalchoices.forEach((x) => {
             let div=document.createElement('div')
            div.innerText=x
            options.append(div)
                        div.addEventListener('click',()=>{
                            check(x)})
        })
}


getquestions()





 function shuffle(arr){
     let currentIndex=arr.length;
     while(currentIndex!=0){
         let randomIndex=Math.floor(Math.random()*currentIndex)
         currentIndex--
         [arr[currentIndex],arr[randomIndex]]=[arr[randomIndex],arr[currentIndex]];
     }
     return arr    
     }




// let startbtn=document.getElementById('startbtn')
// let questions=document.getElementById('questions')
// let options=document.getElementById('options')
// https://the-trivia-api.com/v2/questions
// startbtn.addEventListener('click',quiz)

// function quiz(){
//     fetch('https://the-trivia-api.com/v2/questions')
//     .then(res=>res.json())
//     .then(data=>{
//         console.log(data);
       
//     })
// }
// function shuffle(arr){
//     let currentIndex=arr.length;
//     while(currentIndex!=0){
//         let randomIndex=Math.floor(Math.random()*currentIndex)
//         currentIndex--
//         [arr[currentIndex],arr[randomIndex]]=[arr[randomIndex],arr[currentIndex]];
//     }
//     return arr    
//     }

