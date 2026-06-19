const API_URL =
"http://localhost:3000/transactions";


export const getTransactions = () => {

return fetch(API_URL)
.then(res => res.json());

};


export const addTransaction = (transaction) => {

return fetch(API_URL,{

method:"POST",

headers:{
"Content-Type":"application/json"
},

body:JSON.stringify(transaction)

})

};

export const deleteTransaction = (id)=>{

return fetch(
`${API_URL}/${id}`,
{
method:"DELETE"
}
)

};


export const updateTransaction = (id, transaction)=>{


return fetch(

`${API_URL}/${id}`,

{

method:"PUT",

headers:{

"Content-Type":"application/json"

},

body:JSON.stringify(transaction)


}

)


};