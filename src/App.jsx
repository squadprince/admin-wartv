import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Bets from './pages/Bets.jsx'
import Deposits from './pages/Deposits.jsx'
import Settlements from './pages/Settlements.jsx'
import Wallets from './pages/Wallets.jsx'
import Withdrawals from './pages/Withdrawals.jsx'
import Sidebar from './components/layout/Sidebar.jsx'
import Header from './components/layout/Header.jsx'
import User from './pages/User.jsx'
import Transactions from './pages/Transactions.jsx'
import Settings from './pages/Settings.jsx'
import UserDetails from './pages/UserDetails.jsx'
import Tournament from './pages/Tournament.jsx'
import Teams from './pages/Teams.jsx'
import Players from './pages/Players.jsx'

import CreateMatch from './pages/CreateMatch.jsx'
import OddsControl from './pages/OddsControl.jsx'
import MarketManagement from './pages/MarketManagement.jsx'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      <div className='flex h-screen '>
        <Sidebar/>
        <div className='flex-1 flex flex-col overflow-y-auto '>
          <Header />
    <Routes>
      <Route path='/' element={<Dashboard/>}/>
      <Route path='/bets' element={<Bets/>}/>
      <Route path='/user' element={<User/>}/>
      <Route path='/user-detail/:id' element={<UserDetails/>}/>
      <Route path='/transactions' element={<Transactions/>}/>
      <Route path='/tournament' element={<Tournament/>}/>
      <Route path='/teams' element={<Teams/>}/>
      <Route path='/creat-match' element={<CreateMatch/>}/>
      <Route path='/player' element={<Players/>}/>
      <Route path='/deposits' element={<Deposits/>}/>
      <Route path='/market' element={<MarketManagement/>}/>
      <Route path='/odds' element={<OddsControl/>}/>
      <Route path='/settlement' element={<Settlements/>}/>
      <Route path='/wallets' element={<Wallets/>}/>
      <Route path='/withdrawals' element={<Withdrawals/>}/>
      <Route path='/settings' element={<Settings/>}/>
    </Routes>
    </div>
    </div>
    </div>
    </>
  )
}

export default App
