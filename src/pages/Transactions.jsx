import {useEffect,useState} from "react";

import {
getTransactions
} from "../services/api";


import TransactionList from "../components/TransactionList";



function Transactions(){


const [transactions,setTransactions]=useState([]);



useEffect(()=>{


getTransactions()

.then(data=>{

setTransactions(data);

})


},[]);



return(

<div>


<h1>
All Transactions
</h1>


<TransactionList

transactions={transactions}

/>


</div>

)

}



export default Transactions;