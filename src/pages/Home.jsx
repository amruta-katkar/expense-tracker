import {useEffect,useState} from "react";
import BalanceCard 
from "../components/BalanceCard";
import {
getTransactions
} from "../services/api";
import Filter from "../components/Filter";

import TransactionList from "../components/TransactionList";
import ExpenseChart from "../components/ExpenseChart";

function Home(){


const [transactions,setTransactions]=useState([]);
const [filter,setFilter]=useState("All");
const [date,setDate]=useState("");

useEffect(()=>{


getTransactions()

.then(data=>{

setTransactions(data);

})


},[]);



const filteredTransactions =
transactions.filter((item)=>{


const typeMatch =
filter==="All"
||
item.type===filter;


const dateMatch =
date===""
||
item.date===date;


return typeMatch && dateMatch;


});


return(

<div>


<h1>
Expense Dashboard
</h1>



<BalanceCard

transactions={transactions}

/>

<ExpenseChart

transactions={transactions}

/>


<Filter

filter={filter}

setFilter={setFilter}

date={date}

setDate={setDate}

/>


<TransactionList

transactions={filteredTransactions}

/>



</div>

)

}


export default Home;