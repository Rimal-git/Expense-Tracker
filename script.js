let btn = document.querySelector("button")
let description = document.querySelector(".Description")
let inputAmount = document.querySelector(".inputAmount")
let income = document.querySelector(".income")
let balance = document.querySelector(".balanceAmount")
let expense = document.querySelector(".expense")
let dropdown = document.querySelector("select")
let table = document.querySelector("table")

let totalIncome = 0;
let totalExpense = 0;
let totalBalance = 0;

btn.addEventListener("click", (event) => {
   if(description.value === "" && inputAmount.value !== ""){
         let message = document.createElement("p")
        message.innerText = "Enter Description My LOVE"
        message.style.color = "red"
        message.style.fontSize = "11px"

        inputAmount.insertAdjacentElement("afterend", message)

      

        setTimeout(() => {
            inputAmount.nextElementSibling.remove()
        },700);

        
    }

    else if(description.value === "" && inputAmount.value === ""){
         let message = document.createElement("p")
        message.innerText = "Enter Description and Amount MY LOVE"
        message.style.color = "red"
        message.style.fontSize = "11px"

        inputAmount.insertAdjacentElement("afterend", message)

      

        setTimeout(() => {
            inputAmount.nextElementSibling.remove()
        },700);
    }


    else if (dropdown.value === "income") {

        totalIncome = totalIncome + Number(inputAmount.value)
        totalBalance = totalBalance + Number(inputAmount.value)
    // balance.innerHTML =  "$" + ( Number(balance.innerHTML) + Number(inputAmount.value))
    
    balance.innerHTML = "$ " + totalBalance;
    income.innerHTML = "$ " + totalIncome
    }

    else if (dropdown.value === "expense") {

        totalExpense = totalExpense + Number(inputAmount.value)
        totalBalance = totalBalance - Number(inputAmount.value)

        expense.innerHTML = "$ " + totalExpense
        balance.innerHTML = "$ " + totalBalance

        // balance.innerHTML =   Number(balance.innerHTML) - Number(inputAmount.value)

        // expense.innerHTML = Number(expense.innerHTML) + Number(inputAmount.value)
    }
    if (inputAmount.value === "" && description.value !== ""){
        
    
        let message = document.createElement("p")
        message.innerText = "Enter Amount My LOVE"
        message.style.color = "red"
        message.style.fontSize = "11px"

        inputAmount.insertAdjacentElement("afterend", message)

      

        setTimeout(() => {
            inputAmount.nextElementSibling.remove()
        },700);

        
    }
   
    if (inputAmount.value !== "" && description.value !== "" ) {
        
   
    let html =  `<tr>
                    <td>${description.value}</td>
                    <td>${inputAmount.value}</td>
                    <td>${dropdown.value}</td>
                </tr>`
        table.insertAdjacentHTML("beforeend", html)

 }
inputAmount.value = ""
description.value = ""
} 
)

