import {useState} from "react";

import "../css/form.css";

import {
addTransaction,
updateTransaction
} from "../services/api";


import {
useNavigate,
useLocation
} from "react-router-dom";



function TransactionForm(){


const navigate = useNavigate();

const location = useLocation();


const editData =
location.state?.transaction;



const [title,setTitle]=useState(
editData?.title || ""
);


const [amount,setAmount]=useState(
editData?.amount || ""
);


const [type,setType]=useState(
editData?.type || "expense"
);


const [category,setCategory]=useState(
editData?.category || ""
);

const [date,setDate] = useState("");


const handleSubmit=(e)=>{


e.preventDefault();



const data={

title,

amount:Number(amount),

type,

category,

date

};



if(editData){


updateTransaction(
editData.id,
data
)

.then(()=>{

navigate("/");

});


}

else{


addTransaction(data)

.then(()=>{

navigate("/");

});


}



};




return(

<form onSubmit={handleSubmit}>


<input

value={title}

placeholder="Title"

onChange={
(e)=>setTitle(e.target.value)
}

/>



<input

value={amount}

placeholder="Amount"

onChange={
(e)=>setAmount(e.target.value)
}

/>



<select

value={type}

onChange={
(e)=>setType(e.target.value)
}

>


<option value="income">
Income
</option>


<option value="expense">
Expense
</option>


</select>



<input

value={category}

placeholder="Category"

onChange={
(e)=>setCategory(e.target.value)
}

/>

<input

type="date"

value={date}

onChange={
(e)=>setDate(e.target.value)
}

/>



<button>

{
editData
?
"Update Transaction"
:
"Add Transaction"
}


</button>



</form>

)

}


export default TransactionForm;