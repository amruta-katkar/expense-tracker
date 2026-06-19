import TransactionCard from "./TransactionCard";


function TransactionList({transactions}){


return(

<div>


{
transactions.map((transaction)=>(


<TransactionCard

key={transaction.id}

transaction={transaction}

/>


))

}


</div>

)

}


export default TransactionList;