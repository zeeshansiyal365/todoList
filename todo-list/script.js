const todoList = [
];

renderTodoList()
function renderTodoList(){
let todoListHtml = ''; 

    for(let i = 0; i < todoList.length; i++){
    const todoObject = todoList[i];
    const {name , dueDate} = todoObject;
    const html = `<div>${name}</div> <div>${dueDate}</div>   
    <button onclick = "todoList.splice(${i} , 1); renderTodoList()" class = "delete">Delete</button>`;
    todoListHtml += html;

}
document.querySelector('.todoList-html-container').innerHTML = todoListHtml;
}

function addTodo(){
    const inputEl = document.querySelector('.input');
    const dateEl = document.querySelector('.date');
    const dueDate = dateEl.value;
    const name = inputEl.value;
    todoList.push({name,dueDate});
    inputEl.value = '';
    renderTodoList();

}
