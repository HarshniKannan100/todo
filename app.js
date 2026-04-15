function switchToLogin(){
    document.getElementById("login").style.display = "block";
    document.getElementById("sign-up").style.display = "none";
}

function switchToSignUp(){
    document.getElementById("login").style.display = "none";
    document.getElementById("sign-up").style.display = "block";
}

function displayTodo(){
    document.getElementById("login").style.display = "none";
    document.getElementById("todo").style.display = "block";
    document.getElementById("sign-up").style.display = "none";
    displayTasks();
}

function getUsers(){
    return JSON.parse(localStorage.getItem("users") || "[]");
}

function saveUser(users){
    localStorage.setItem("users", JSON.stringify(users));
}

function login(){
    const username = document.getElementById("login-username").value;
    const password = document.getElementById("login-password").value;   
    const users = getUsers();

    const user = users.find(u => u.username === username && u.password === password);
    if(user){
        alert("Login successful!");
        localStorage.setItem("currentUser", user.username);
        displayTodo();
    } else {
        alert("Invalid username or password.");
    }
}

function signUp(){
    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;   
    const users = getUsers();

    const userExists = users.some(u => u.username === username);
    if(userExists){
        alert("User already exists.");
    } else {
        newUser={
            username:username,
            password:password,
            todos:[]
        };
        users.push(newUser);
        saveUser(users);
        alert("Sign up successful!");
        switchToLogin();
    }
}

function addTask(){
    const task=document.getElementById("task").value;
    if(task){
        const users=getUsers();
        const currentUser=localStorage.getItem("currentUser");
        const user=users.find(u=>u.username === currentUser);
        if(user){
            user.todos.push(task);
            saveUser(users);
            document.getElementById("task").value = "";
            console.log(user.todos);
            displayTasks();
        }
    }
}

function displayTasks(){
    const users=getUsers();
    const currentUser=localStorage.getItem("currentUser");
    const user=users.find(u=>u.username === currentUser);
    const taskList = document.getElementById("task-list");
    taskList.innerHTML = "";

    if(user){
        user.todos.forEach(task => {
            const li = document.createElement("li");
            li.textContent = task;
            taskList.appendChild(li);
        });
    }
}

function logout(){
    localStorage.removeItem("currentUser");
    document.getElementById("todo").style.display = "none";
    switchToLogin();
}

