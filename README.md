# Expense Tracker Application 

A React-based Expense Tracker application that helps users manage income and expenses, track balance, analyze spending, and perform complete transaction management.

This project demonstrates core React concepts including:

- Components
- React Router
- useState()
- useEffect()
- Fetch API
- JSON Server
- CRUD operations
- Props and Prop Drilling
- Filtering
- Data visualization
- External CSS architecture

---

# Project Overview

The Expense Tracker allows users to:

- Add income and expenses
- View transaction history
- Edit transactions
- Delete transactions
- Calculate total balance
- Track income and expense summary
- Filter transactions
- View expense distribution chart

The application uses:

Frontend:
- React

Backend:
- JSON Server (Mock REST API)

Database:
- db.json

---

# Application Architecture


```
                 User
                   |
                   |
            React Frontend
                   |
        ---------------------
        |                   |
    Components          React Router
        |
        |
    React State
(useState/useEffect)
        |
        |
      Fetch API
        |
        |
    JSON Server
        |
        |
      db.json
```


---

# Tech Stack

## Frontend

- React
- JavaScript
- React Router DOM
- CSS


## Backend

- JSON Server


## API Communication

- Fetch API


## State Management

- useState
- useEffect


---

# Project Structure


```
src
│
├── App.jsx
│
├── components
│   │
│   ├── Navbar.jsx
│   ├── BalanceCard.jsx
│   ├── TransactionList.jsx
│   ├── TransactionCard.jsx
│   ├── TransactionForm.jsx
│   ├── Filter.jsx
│   └── ExpenseChart.jsx
│
│
├── pages
│   │
│   ├── Home.jsx
│   ├── Transactions.jsx
│   └── AddTransaction.jsx
│
│
├── services
│   │
│   └── api.js
│
│
├── css
│   │
│   ├── navbar.css
│   ├── card.css
│   └── form.css
│
│
└── data
    └── db.json

```

---

# Features Implemented


## 1. Dashboard

Displays:

- Total Balance
- Total Income
- Total Expense
- Expense Chart
- Recent Transactions


Example:

```
Balance : ₹40000

Income : ₹50000

Expense : ₹10000
```


---

# 2. Add Transaction

Users can add:

- Income
- Expense


Transaction fields:

```
Title
Amount
Type
Category
Date
```


Example:


```json
{
"title":"Food",
"amount":500,
"type":"expense",
"category":"Food",
"date":"2026-06-19"
}

```

---

# 3. Transaction List

Displays all transactions.


Example:

```
Salary

₹50000

income


Food

₹500

expense

```


---

# 4. Edit Transaction


Users can update existing transactions.


Flow:

```
Edit Button

      |

Load Existing Data

      |

Update Form

      |

PUT Request

      |

JSON Server Update

```


---

# 5. Delete Transaction


Flow:

```
Delete Button

      |

DELETE API Request

      |

JSON Server Removes Data

      |

Updated UI

```

---

# 6. Balance Calculation


Income calculation:

```javascript

transactions
.filter(item=>item.type==="income")
.reduce((sum,item)=>sum+item.amount,0)

```


Expense calculation:

```javascript

transactions
.filter(item=>item.type==="expense")
.reduce((sum,item)=>sum+item.amount,0)

```


Balance:

```
Income - Expense
```


---

# 7. Filtering System


Implemented filters:


## Type Filter

Options:

```
All

Income

Expense

```


Example:

```
Expense

Food
Rent
Travel

```



## Date Filter


Filter transactions by date:

Example:

```
2026-06-19

```


---

# 8. Expense Chart


Displays expense distribution using transaction data.


Example:

```
Food       ₹5000

Travel     ₹2000

Bills      ₹3000

```


---

# CRUD Operations


## Create

Method:

```
POST
```


Used for:

Adding new transactions



---

## Read

Method:

```
GET
```


Used for:

Fetching transactions


---

## Update

Method:

```
PUT
```


Used for:

Editing transactions


---

## Delete

Method:

```
DELETE
```


Used for:

Removing transactions


---

# Routing Structure


Implemented using:

```
react-router-dom
```


Routes:


```
/
/dashboard


/transactions

All transactions


/add

Add/Edit transaction

```


---

# Data Flow


```
JSON Server

      |

Fetch API

      |

React State

      |

Props

      |

Components

      |

UI

```


---

# React Concepts Used


## Components

Reusable UI sections:

- Navbar
- TransactionCard
- BalanceCard
- TransactionForm


---

## useState()

Used for:

- Form values
- Transactions
- Filters
- Date selection


Example:

```javascript
const [transactions,setTransactions]=useState([])

```


---

## useEffect()

Used for:

Fetching data after component load.


Example:

```javascript

useEffect(()=>{

fetchTransactions()

},[])

```


---

## Prop Drilling


Data flow:


```
Home

 |

TransactionList

 |

TransactionCard

```


Example:


```jsx
<TransactionList
transactions={transactions}
/>

```


---

# Installation and Setup


Clone project:


```
git clone <repository-url>

```


Install dependencies:


```
npm install

```


Install JSON Server:


```
npm install json-server

```


---

# Running Project


Start React:


```
npm run dev

```


Start JSON Server:


```
npm run server

```


React runs on:


```
http://localhost:5173
```


JSON Server:


```
http://localhost:3000/transactions

```


---

# Database Structure


db.json:


```json
{

"transactions":[

{

"id":1,

"title":"Salary",

"amount":50000,

"type":"income",

"category":"Job",

"date":"2026-06-01"

}

]

}

```


---

# Future Improvements


Possible upgrades:


- Authentication
- Context API
- Protected Routes
- Budget Management
- Monthly Reports
- Search
- Pagination
- Dark Mode
- Export CSV
- Real Backend with Node.js + MongoDB


---

# Learning Outcomes


Through this project:

- Built reusable React components
- Implemented CRUD operations
- Connected frontend with backend API
- Managed application state
- Created reusable UI architecture
- Implemented routing
- Worked with REST API concepts


---

# Project Summary


Expense Tracker is a React financial management application built with component-based architecture. It uses React for the frontend, JSON Server as a mock backend, and Fetch API for communication. The application supports complete transaction management with filtering, calculations, and visualization.
