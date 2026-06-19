function Filter({filter,setFilter,date,setDate}){


return(

<div>


<select

value={filter}

onChange={(e)=>setFilter(e.target.value)}

>

<option value="All">
All
</option>


<option value="income">
Income
</option>


<option value="expense">
Expense
</option>


</select>



<input

type="date"

value={date}

onChange={(e)=>setDate(e.target.value)}

/>


</div>

)

}


export default Filter;