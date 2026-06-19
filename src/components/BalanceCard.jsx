function BalanceCard({transactions}){


const income = transactions

.filter(
(item)=>item.type==="income"
)

.reduce(
(sum,item)=>sum+item.amount,
0
);



const expense = transactions

.filter(
(item)=>item.type==="expense"
)

.reduce(
(sum,item)=>sum+item.amount,
0
);



const balance = income-expense;



return(

<div>


<h2>
Balance : ₹{balance}
</h2>


<h3>
Income : ₹{income}
</h3>


<h3>
Expense : ₹{expense}
</h3>



</div>

)

}


export default BalanceCard;