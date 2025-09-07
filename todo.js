let todoItemsContainer = document.getElementById("todoItemsContainer");

let addTodoBtn = document.getElementById("addTodoButton")

let saveTodoBtn = document.getElementById("saveTodoButton")


function getTodoListFromLocalStorage(){
    
    let stringifyTodoList = localStorage.getItem('todoList')
    let parsedTodoList = JSON.parse(stringifyTodoList)
    if(parsedTodoList === null){
        return[]
    }else{
    return parsedTodoList
    }

}

let todoList = getTodoListFromLocalStorage()

console.log(todoList)



saveTodoBtn.onclick = function(){
    localStorage.setItem('todoList', JSON.stringify(todoList))
    
}



addTodoBtn.onclick = function(){
    onAddTodo()
} 
    


function onTodoStatusChange(checkboxId, labelId, todoId){
    let checkboxElement = document.getElementById(checkboxId);
    let labelElement = document.getElementById(labelId);
    labelElement.classList.toggle('checked')
    let todoObjectIndex = todoList.findIndex(function(eachTodo){
        let eachTodoId = "todo" + eachTodo.unique
        if(eachTodoId === todoId){
            return true
        }else{
            return false
        }
    })

    let todoObject = todoList[todoObjectIndex]

    if(todoObject.isChecked === true){
        todoObject.isChecked = false;
    }else{
        todoObject.isChecked = true;
    }

}



function onDeleteTodo(todoId){
    let todoElements = document.getElementById(todoId)
    todoItemsContainer.removeChild(todoElements)
    console.log(todoId)
    console.log(todoList)
    let deleteIndex = todoList.findIndex(function(eachTodo){
        let eachTodoId = "todo"+ eachTodo.unique;
        if(eachTodoId === todoId){
            return true
        } else{
            return false
        }   
    })
    todoList.splice(deleteIndex,1)
    
}

function createAndAppendTodo(todo){
    let todoId = 'todo'+todo.unique;
    let checkboxId = "checkbox"+todo.unique;
    let labelId = "label"+todo.unique ;


    let todoElement = document.createElement("li"); 
    todoElement.id = todoId
    todoElement.classList.add("todo-item-container", "d-flex","flex-row" );
    todoItemsContainer.appendChild(todoElement);

    let inputElement = document.createElement("input");
    inputElement.type="checkbox";
    inputElement.id = checkboxId;
    inputElement.checked = todo.isChecked

    inputElement.classList.add("checkbox-list");

    inputElement.onclick = function(){
        onTodoStatusChange(checkboxId, labelId, todoId)
    }

    todoElement.appendChild(inputElement);

    let labelContainer = document.createElement("div");
    labelContainer.classList.add("label-container", 'd-flex' , 'flex-row')
    todoElement.appendChild(labelContainer)


    let labelElement = document.createElement("label")
    labelElement.htmlFor = checkboxId
    labelElement.id = labelId
    labelElement.classList.add("checkbox-label" )
    labelElement.textContent = todo.text
    
    if(todo.isChecked === true){
    labelElement.classList.add('checked')
}

    labelContainer.appendChild(labelElement)


    let deleteIconContainer = document.createElement("div")
    deleteIconContainer.classList.add("delete-icon-container");
    labelContainer.appendChild(deleteIconContainer)

    let deleteIcon = document.createElement("i");
    deleteIcon.classList.add("far", "fa-trash-alt", "delete-icon")
    deleteIcon.onclick = function(){
        onDeleteTodo(todoId)
    }

    deleteIconContainer.appendChild(deleteIcon)

}


function onAddTodo(){
    let todosCount =  todoList.length
    todosCount = todosCount + 1 

    let userInputElement = document.getElementById("todoUserInput")
    let userInputValue =  userInputElement.value

    if(userInputValue===""){
        return alert("Enter valid input")
        
    }

    let newTodo = {
        text : userInputValue,
        unique : todosCount,
        isChecked :false
    }
    todoList.push(newTodo)
    createAndAppendTodo(newTodo)
    userInputElement.value=''
}


addTodoBtn.onclick = function(){
    onAddTodo()
} 

for (let obj of todoList){
    createAndAppendTodo(obj)
}

 

