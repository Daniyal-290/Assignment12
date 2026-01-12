// --- QUESTION 1 ---

// i. 
const mainContent = document.getElementById("main-content");
console.log("1.i. Main Content Element:", mainContent);

// ii. 
console.log("1.ii. Children of Main Content:", mainContent.children);
Array.from(mainContent.children).forEach(child => console.log("   - Child:", child));

// iii. 
const renderElements = document.getElementsByClassName("render");
console.log("1.iii. InnerHTML of .render elements:");
Array.from(renderElements).forEach(el => console.log("   - " + el.innerHTML));

// iv. 
const firstNameInput = document.getElementById("first-name");
firstNameInput.value = "Alex";
console.log("1.iv. Filled First Name input with 'Alex'");

// v. 
const lastNameInput = document.getElementById("last-name");
const emailInput = document.getElementById("email");

lastNameInput.value = "Bank";
emailInput.value = "alexbank@example.com";
console.log("1.v. Filled Last Name and Email");


// --- QUESTION 2 ---

// i. 
const formContent = document.getElementById("form-content");
console.log("2.i. Node Type of #form-content:", formContent.nodeType); 

// ii. 
const lastNameElement = document.getElementById("lastName");
console.log("2.ii. Node Type of #lastName:", lastNameElement.nodeType); 
console.log("      Child Node ([0] - text node) Type:", lastNameElement.childNodes[0].nodeType); 

// iii. 
lastNameElement.childNodes[0].nodeValue = "Last Name: Updated Bank";
console.log("2.iii. Updated child node text of #lastName");

// iv. 
const firstChild = mainContent.firstChild; 
const lastChild = mainContent.lastChild;   
console.log("2.iv. First Child of #main-content:", firstChild);
console.log("      Last Child of #main-content:", lastChild);


// v. 
const nextSib = lastNameElement.nextSibling;
const prevSib = lastNameElement.previousSibling;
console.log("2.v. Next Sibling of #lastName:", nextSib);
console.log("     Previous Sibling of #lastName:", prevSib);

// vi. 
const emailNode = document.getElementById("email");
const parent = emailNode.parentNode;
console.log("2.vi. Parent of #email:", parent);
console.log("      Node Type of #email:", emailNode.nodeType);
