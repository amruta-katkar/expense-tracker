import {Routes, Route} from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Transactions from "./pages/Transactions";
import AddTransaction from "./pages/AddTransaction";


function App(){

return(

<>

<Navbar/>


<Routes>

<Route 
path="/"
element={<Home/>}
/>


<Route
path="/transactions"
element={<Transactions/>}
/>


<Route
path="/add"
element={<AddTransaction/>}
/>


</Routes>

</>

)

}


export default App;