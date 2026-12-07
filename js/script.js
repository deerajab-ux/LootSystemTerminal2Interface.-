//declare an array that holds the loot 
const loot = [];

//getelementid will bring back the ids from html to be used for js
const lootName = document.getElementById("lootName");

const lootNumber = document.getElementById("lootNumber");

const activateButton = document.getElementById("activateButton");

const validationMessage = document.getElementById("validationMessage");

const list = document.getElementById("list");

const total = document.getElementById("total");

//activateButton function, reads the button press and prompty executes itself
activateButton.addEventListener("click", function ()
{
    //grabs and creates variables from outside to read them and execute them into the script
    const itemName = lootName.value;
    const itemValue = Number(lootNumber.value);
    let totalValue = 0;
    let lootList = "";

// if statement to ask if the grabbed variables (lootName and lootNumber are valid to pass and if not display a message what went wrong)
    if (itemName === "" )
    {
        validationMessage.innerHTML = "you need to enter an item";
    }
    else if (lootNumber.value === "" || isNaN(itemValue))
    {
        validationMessage.innerHTML = "you need to enter a number";
    }
    else if (itemValue < 0)
    {
        validationMessage.innerHTML = "must be a postive number";
    }
    else 
    {
    //when passed the if push both variables back into the array 
    loot.push({name: itemName, value: itemValue});
    //read the array again to update itself on its old and new inputs 
    for (let i = 0; i < loot.length; i++)
    {
        lootList += "[" + (i + 1) + "] " + loot[i].name + " - " + loot[i].value;
    }
    for (let i = 0; i < loot.length; i++)
    {
        totalValue += loot[i].value;
    }
    //after reading it, render both variables into a innerHTML that will put it back into index.html and present it to the page
    total.innerHTML = totalValue;
    list.innerHTML = lootList;
    }

});
/* 
Debugging reflection: Put a breakpoint on the line that pushes the users input into the array (line 38) and observing it.
Before anything happened, the loot array was empty, with no loot that had any value but after input (in this example wood with a value of 10) it would activate the function.
ActivateButton would respond to this click and and peruse through itself stating the variables, with if statements, when that was veriified it would push into the loops.
It would repeat its loop to remember the past inputs and the one added, then do the same for the values within the lootlist. 
After it does this it would display it with the innerHTML and finish its script waiting for another input. 

To summarize, as soon as the button is pressed the function checks if the prerequisites are met (if they are not it will not process the input and display a message)
Once met, the function pushes this into the loot array which goes through a loop to check if it already has other loot and display it with the added loot. 
It does the same for the value which then follows by pushing this new info into innerHTML and displaying it to the index for the user to see.
this showed me that data and dispay are seperate one works beheind the scenes and the other must display its work to allow the person to see it. 
The array gets the first update, then the DOM if it's written in.

*/