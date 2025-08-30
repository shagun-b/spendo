import React, { useState,useEffect } from 'react'
import { Route,Routes,Navigate } from 'react-router-dom';
import Transfer from './pages/Transfer';
import Report from './pages/Report';
import Budget from './pages/Budget';
import Header from './components/Header';
import Sidemenu from './components/Sidemenu';
import Home from './pages/Home';
import Footer from './components/Footer';
import Login from './pages/Login';
import Signup from './pages/Signup';
import PopModal from './components/PopModal';
import ExpensePop from './components/ExpensePop'
import TravelPop from './components/TravelPop'
import FoodPop from './components/FoodPop'
import Shopping from './components/Shopping'
import GroceryPop from './components/GroceryPop'
import axios from 'axios';
import Data from './pages/Data';
import {jwtDecode} from 'jwt-decode';
import PopBudget from './components/PopBudget';

const App = () => {
  const[showModal,setShowModal]=useState(false)
  const[budgetModal,setBudgetModal]=useState(false)
  const[epop,setEpop]=useState(false)
  const[tpop,setTpop]=useState(false)
  const[fpop,setFpop]=useState(false)
  const[spop,setSpop]=useState(false)
  const[gpop,setGpop]=useState(false)
  const[expenses,setExpenses]=useState([])
  const[user,setUser]=useState(false)
   const [highlightedId, setHighlightedId] = useState(null);

  
useEffect(()=>{
          const isTokenExpired = (token) => {
            try {
              const decoded = jwtDecode(token);
              return decoded.exp * 1000 < Date.now(); // exp is in seconds
            } catch (e) {
              return true; // invalid token
            }
          };
          const token = localStorage.getItem("token");
          if (token && isTokenExpired(token)) {
            localStorage.removeItem("token");
            localStorage.removeItem("user");
            setUser(false)
          }
                
          const fetchTasks = async () => {
            const token = localStorage.getItem("token");
            console.log(token)
                try{
                  
                    const res = await axios.get(`http://localhost:8000/api/v1/user/getexpense`,
                        {headers: {
                        Authorization: `Bearer ${token}`
                        }}
                    );
                        
                        console.log(res.data.expense)
                        setExpenses(res.data.expense);
                        
                    } 
                    catch (error) {
                        console.error("Error fetching tasks:", error.message);
                    }
                
                    };

               fetchTasks();
        
  }, [user]);

  useEffect(()=>{
      const storedUser = JSON.parse(localStorage.getItem("user"));
          if (storedUser) {
            setUser(true);
          } 
    },[])

  const handleExpense = (newExpense) => {
     if (!newExpense) return;
    setExpenses((prev) => [...prev, newExpense]); 
  };

  const onAdd=()=>{
    setShowModal(true)
  }
  const onBudget=()=>{
    setBudgetModal(true)
  }
  const onE=()=>{
    setEpop(true)
  }
  const onT=()=>{
    setTpop(true)
  }
  const onF=()=>{
    setFpop(true)
  }
  const onS=()=>{
    setSpop(true)
  }
  const onG=()=>{
    setGpop(true)
  }
  const handleData=(newdata)=>{
    // console.log(newdata)
    setBudget(newdata)
  }

  return (
    <div className='flex flex-col' >
      <Header user={user} setUser={setUser} expenses={expenses} setHighlightedId={setHighlightedId}/>
      
      <main className='flex'>
       <Sidemenu user={user}/>
        <Routes> 
            <Route path='/' element={user ? <Navigate to="/Transfer" /> : <Home><Footer/></Home>}/>
            <Route  path='/Transfer' element={<Transfer onAdd={onAdd} onE={onE} onT={onT} onF={onF} onS={onS} onG={onG} expenses={expenses} setExpenses={setExpenses} highlightedId={highlightedId}/>} />
            <Route path='/Report' element={<Report/>} />
            <Route path='/Budget' element={<Budget expenses={expenses} onBudget={onBudget} />} />
            <Route path='/Login' element={<Login setUser={setUser}><Footer/></Login>}/>
            <Route path='/Signup' element={<Signup><Footer/></Signup>}/>
            <Route path='/data' element={<Data/>}/>
        </Routes>
        
        </main>
        
        {showModal && <PopModal onClose={()=>setShowModal(false)} handleExpense={handleExpense} />}
        {budgetModal && <PopBudget onClose={()=>setBudgetModal(false)} onButton={handleData}/>}
        {epop && <ExpensePop onClose={()=>setEpop(false)} expenses={expenses} setExpenses={setExpenses} />}
        {tpop && <TravelPop onClose={()=>setTpop(false)} expenses={expenses} setExpenses={setExpenses} />}
        {fpop && <FoodPop onClose={()=>setFpop(false)} expenses={expenses} setExpenses={setExpenses} />}
        {spop && <Shopping onClose={()=>setSpop(false)} expenses={expenses} setExpenses={setExpenses} />}
        {gpop && <GroceryPop onClose={()=>setGpop(false)} expenses={expenses} setExpenses={setExpenses} />}
        
    </div>
  )
}

export default App
