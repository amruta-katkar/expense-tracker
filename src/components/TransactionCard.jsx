import {
deleteTransaction
} from "../services/api";


import "../css/card.css";

import {
useNavigate
} from "react-router-dom";


function TransactionCard({transaction}){


const navigate = useNavigate();



const handleDelete=()=>{


deleteTransaction(transaction.id)

.then(()=>{

window.location.reload();

})


};



const handleEdit=()=>{


navigate(
"/add",
{
state:{
transaction
}
}
);


};



return(

<div>


<h3>
{transaction.title}
</h3>


<p>
Amount: ₹{transaction.amount}
</p>


<p>
Type: {transaction.type}
</p>


<p>
Category: {transaction.category}
</p>


<button onClick={handleEdit}>

Edit

</button>


<button onClick={handleDelete}>

Delete

</button>



</div>

)

}


export default TransactionCard;