import { Link } from "react-router-dom";
import "../css/navbar.css";

function Navbar(){

return(

<nav>

<h2>
Expense Tracker
</h2>


<Link to="/">
Home
</Link>


<Link to="/transactions">
Transactions
</Link>


<Link to="/add">
Add
</Link>


</nav>

)

}


export default Navbar;