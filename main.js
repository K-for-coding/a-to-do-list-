let tasks=[]

if(localStorage.getItem("tasks")){
tasks=JSON.parse(localStorage.getItem("tasks"))
rendertask()
}

function add() {
 let text=document.getElementById("write") 
let todo=text.value.trim() 

if(todo===""){
alert("please write a valid task.")
return
}
let task={
todo:todo,
completed:false
}
tasks.push(task)
save2local()
rendertask()
text.value=""
}

function rendertask(){
let ul=document.getElementById("todo")
ul.innerHTML=""
for (let i = 0; i < tasks.length; i++) {
 let li=document.createElement("li")  

 let span=document.createElement("span")
 span.className="numtask"
 span.textContent=(i+1)+". "+tasks[i].todo

if(tasks[i].completed){
span.classList.add("completed")
}

 let checkbox=document.createElement("input")
 checkbox.className="checkit"
 checkbox.type="checkbox"
 checkbox.checked=tasks[i].completed

 checkbox.onclick=function(){
toggle(i)
 }

let erase=document.createElement("button")
erase.className="erase"
erase.textContent="X"
erase.onclick=function(){
deletee()
}


let div=document.createElement("div")
div.className="divv"
div.appendChild(checkbox)
div.appendChild(erase)
li.appendChild(span)
li.appendChild(div)
ul.appendChild(li)
}
}

function toggle(index){
tasks[index].completed=!tasks[index].completed
rendertask()
}

function deletee(index){
tasks.splice(index,1)
save2local()
rendertask()
}


let mode="light"
function woah(){
let om=document.getElementById("waitt")
if(mode=="light"){
om.href="style.css"
mode="dark"
}
else{
om.href="style2.css"
mode="light"
}}

function save2local(){
localStorage.setItem("tasks",JSON.stringify(tasks))}

