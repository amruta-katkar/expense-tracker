import {
Pie
} from "react-chartjs-2";


import {

Chart as ChartJS,

ArcElement,

Tooltip,

Legend

} from "chart.js";


ChartJS.register(
ArcElement,
Tooltip,
Legend
);



function ExpenseChart({transactions}){


const expenses =
transactions.filter(
(item)=>item.type==="expense"
);



const categories = expenses.map(
(item)=>item.category
);



const amounts = expenses.map(
(item)=>item.amount
);



const data={


labels:categories,


datasets:[

{

label:"Expenses",

data:amounts

}

]

};



return(

<div>


<h2>
Expense Distribution
</h2>


<Pie data={data}/>


</div>

)

}



export default ExpenseChart;