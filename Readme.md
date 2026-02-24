Answers to Questions

1. What is the difference between getElementById, getElementsByClassName, and querySelector / querySelectorAll? 

Ans:# getElementbyid is a singal element,its using & returne always to select one element by id , then # getElementbyClassName If you want to find all HTML elements with the same class name, use getElementsByClassName(). it can returns multiple Elements because many elements can have same class. & #If you want to find all HTML elements that match a specified CSS selector (id, class names, types, attributes, values of attributes, etc), use the querySelectorAll() method.

2.How do you create and insert a new element into the DOM? 
  
  Ans: To create and insert a new element into the DOM-

 Access a paragraph Element let myPara = document.getElementById("");  
Add text to the element newParagraph.textContent = "This is a new paragraph.";
 Insert it into the body document.body.appendChild(newParagraph); 

 3.What is Event Bubbling? And how does it work? 
 ans:Event Bubbling is a procese when javaScript is used in HTML Page,JavaScript can react on events. javaScript lets you execute code when events are detected, event does not only affect the elements. 
 
 How it work: 
 The event runs on the button first ,its move to the parent (div),then its goes up to the body & Document.

 4.What is Event Delegation in JavaScript? Why is it useful? ans: Event deligation is a technique where we add one event listener to a parent element. It is usfule because of event bubbling. When a child element is clicked, the event bubbles up to the parent. The parent can then handle the event. 

 5. What is the difference between preventDefault() and stopPropagation() methods? 
 
 Ans: difference between preventDefault() and stopPropagation() both method are using JavaScript Event handeling,  preventDefault() stops the default action of an element. stopPropagation() stop the event from bubbiling up to parent element.