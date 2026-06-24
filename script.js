// ========================================
// DSA VISUALIZER
// Part 1 - Navigation + Stack
// ========================================

let currentStructure = "";

// Data Structures
let stack = [];
let queue = [];
let linkedList = [];

// -----------------------------
// Navigation
// -----------------------------

function showHomePage() {

    document.getElementById("homePage").classList.remove("hidden");
    document.getElementById("selectionPage").classList.add("hidden");
    document.getElementById("operationPage").classList.add("hidden");

}

function showSelectionPage() {

    document.getElementById("homePage").classList.add("hidden");
    document.getElementById("selectionPage").classList.remove("hidden");
    document.getElementById("operationPage").classList.add("hidden");

}

function openOperations(type) {

    currentStructure = type;

    document.getElementById("selectionPage").classList.add("hidden");
    document.getElementById("operationPage").classList.remove("hidden");

    const title = document.getElementById("structureTitle");
    const buttons = document.getElementById("buttonsContainer");

    buttons.innerHTML = "";
    document.getElementById("message").innerHTML = "";
    document.getElementById("complexity").innerHTML = "-";

    if(type === "stack"){

        title.innerHTML = "📚 STACK";

        addButton("Push",pushStack);
        addButton("Pop",popStack);
        addButton("Peek",peekStack);
        addButton("Size",stackSize);
        addButton("isEmpty",stackIsEmpty);
        addButton("Clear",clearStack);

        renderStack();

    }

    else if(type === "queue"){

        title.innerHTML = "📥 QUEUE";

        addButton("Enqueue",enqueue);
        addButton("Dequeue",dequeue);
        addButton("Front",frontQueue);
        addButton("Rear",rearQueue);
        addButton("Size",queueSize);
        addButton("isEmpty",queueIsEmpty);
        addButton("Clear",clearQueue);

        renderQueue();

    }

    else{

        title.innerHTML = "🔗 LINKED LIST";

        addButton("Insert Beginning",insertBeginning);
        addButton("Insert End",insertEnd);
        addButton("Delete Beginning",deleteBeginning);
        addButton("Delete End",deleteEnd);
        addButton("Search",searchNode);
        addButton("Reverse",reverseList);
        addButton("Size",listSize);
        addButton("Clear",clearList);

        renderLinkedList();

    }

}

// -----------------------------
// Create Buttons
// -----------------------------

function addButton(text,func){

    const btn = document.createElement("button");

    btn.innerHTML = text;

    btn.onclick = func;

    document.getElementById("buttonsContainer").appendChild(btn);

}

// -----------------------------
// Common Message
// -----------------------------

function showMessage(msg){

    document.getElementById("message").innerHTML = msg;

}

function setComplexity(value){

    document.getElementById("complexity").innerHTML = value;

}

// ===================================
// STACK
// ===================================

function pushStack(){

    const input=document.getElementById("valueInput");

    const value=input.value.trim();

    if(value===""){

        showMessage("Enter a value");

        return;

    }

    stack.push(value);

    input.value="";

    renderStack();

    showMessage("✅ "+value+" pushed successfully");

    setComplexity("O(1)");

}

function popStack(){

    if(stack.length===0){

        showMessage("Stack is Empty");

        return;

    }

    let value=stack.pop();

    renderStack();

    showMessage("❌ "+value+" popped");

    setComplexity("O(1)");

}

function peekStack(){

    if(stack.length===0){

        showMessage("Stack is Empty");

        return;

    }

    showMessage("Top Element : "+stack[stack.length-1]);

    setComplexity("O(1)");

}

function stackSize(){

    showMessage("Size : "+stack.length);

    setComplexity("O(1)");

}

function stackIsEmpty(){

    showMessage(stack.length===0 ? "Stack is Empty" : "Stack is Not Empty");

    setComplexity("O(1)");

}

function clearStack(){

    stack=[];

    renderStack();

    showMessage("Stack Cleared");

    setComplexity("O(1)");

}

function renderStack(){

    const container=document.getElementById("visualContainer");

    container.innerHTML="";

    if(stack.length===0){

        container.innerHTML="<h2>Stack is Empty</h2>";

        return;

    }

    container.style.flexDirection="column-reverse";

    stack.forEach(item=>{

        const div=document.createElement("div");

        div.className="stack-item";

        div.innerHTML=item;

        container.appendChild(div);

    });

}

// ===================================
// QUEUE
// ===================================

function enqueue() {

    const input = document.getElementById("valueInput");
    const value = input.value.trim();

    if (value === "") {
        showMessage("Enter a value");
        return;
    }

    queue.push(value);

    input.value = "";

    renderQueue();

    showMessage("✅ " + value + " enqueued successfully");

    setComplexity("O(1)");

}

function dequeue() {

    if (queue.length === 0) {

        showMessage("Queue is Empty");

        return;

    }

    const value = queue.shift();

    renderQueue();

    showMessage("❌ " + value + " dequeued");

    setComplexity("O(n)");

}

function frontQueue() {

    if (queue.length === 0) {

        showMessage("Queue is Empty");

        return;

    }

    showMessage("Front Element : " + queue[0]);

    setComplexity("O(1)");

}

function rearQueue() {

    if (queue.length === 0) {

        showMessage("Queue is Empty");

        return;

    }

    showMessage("Rear Element : " + queue[queue.length - 1]);

    setComplexity("O(1)");

}

function queueSize() {

    showMessage("Queue Size : " + queue.length);

    setComplexity("O(1)");

}

function queueIsEmpty() {

    if (queue.length === 0)
        showMessage("Queue is Empty");
    else
        showMessage("Queue is Not Empty");

    setComplexity("O(1)");

}

function clearQueue() {

    queue = [];

    renderQueue();

    showMessage("Queue Cleared");

    setComplexity("O(1)");

}

function renderQueue() {

    const container = document.getElementById("visualContainer");

    container.innerHTML = "";

    container.style.flexDirection = "row";

    if (queue.length === 0) {

        container.innerHTML = "<h2>Queue is Empty</h2>";

        return;

    }

    queue.forEach((item, index) => {

        const div = document.createElement("div");

        div.className = "queue-item";

        if (index === 0) {
            div.innerHTML = "<strong>Front</strong><br>" + item;
        }
        else if (index === queue.length - 1) {
            div.innerHTML = "<strong>Rear</strong><br>" + item;
        }
        else {
            div.innerHTML = item;
        }

        container.appendChild(div);

    });

}

// ===================================
// LINKED LIST
// ===================================

function insertBeginning() {

    const input = document.getElementById("valueInput");
    const value = input.value.trim();

    if (value === "") {
        showMessage("Enter a value");
        return;
    }

    linkedList.unshift(value);

    input.value = "";

    renderLinkedList();

    showMessage("✅ " + value + " inserted at beginning");

    setComplexity("O(1)");
}

function insertEnd() {

    const input = document.getElementById("valueInput");
    const value = input.value.trim();

    if (value === "") {
        showMessage("Enter a value");
        return;
    }

    linkedList.push(value);

    input.value = "";

    renderLinkedList();

    showMessage("✅ " + value + " inserted at end");

    setComplexity("O(1)");
}

function deleteBeginning() {

    if (linkedList.length === 0) {

        showMessage("Linked List is Empty");

        return;
    }

    const value = linkedList.shift();

    renderLinkedList();

    showMessage("❌ " + value + " deleted from beginning");

    setComplexity("O(1)");
}

function deleteEnd() {

    if (linkedList.length === 0) {

        showMessage("Linked List is Empty");

        return;
    }

    const value = linkedList.pop();

    renderLinkedList();

    showMessage("❌ " + value + " deleted from end");

    setComplexity("O(1)");
}

function searchNode() {

    const value = document.getElementById("valueInput").value.trim();

    if (value === "") {

        showMessage("Enter a value");

        return;
    }

    const index = linkedList.indexOf(value);

    if (index !== -1)
        showMessage("✅ Found at Position : " + (index + 1));
    else
        showMessage("❌ Element Not Found");

    setComplexity("O(n)");
}

function reverseList() {

    linkedList.reverse();

    renderLinkedList();

    showMessage("✅ Linked List Reversed");

    setComplexity("O(n)");
}

function listSize() {

    showMessage("Size : " + linkedList.length);

    setComplexity("O(1)");
}

function clearList() {

    linkedList = [];

    renderLinkedList();

    showMessage("Linked List Cleared");

    setComplexity("O(1)");
}

function renderLinkedList() {

    const container = document.getElementById("visualContainer");

    container.innerHTML = "";

    container.style.flexDirection = "row";

    if (linkedList.length === 0) {

        container.innerHTML = "<h2>Linked List is Empty</h2>";

        return;
    }

    linkedList.forEach((item, index) => {

        const node = document.createElement("div");

        node.className = "node";

        const box = document.createElement("div");

        box.className = "node-box";

        box.innerHTML = item;

        node.appendChild(box);

        if (index !== linkedList.length - 1) {

            const arrow = document.createElement("div");

            arrow.className = "arrow";

            arrow.innerHTML = "➜";

            node.appendChild(arrow);
        }

        container.appendChild(node);

    });

    const nullNode = document.createElement("div");

    nullNode.style.fontWeight = "bold";

    nullNode.style.fontSize = "22px";

    nullNode.innerHTML = "NULL";

    container.appendChild(nullNode);
}

// ===================================
// INITIALIZE
// ===================================

showHomePage();

