import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Transactions from './components/Transactions';
import Investments from './components/Investments';

function App() {
  const [token, setToken] = useState(localStorage.getItem('token'));

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<Login setToken={setToken} />} />
        <Route
          path="/transactions"
          element={token ? <Transactions /> : <Navigate to="/login" />}
        />
        <Route
          path="/investments"
          element={token ? <Investments /> : <Navigate to="/login" />}
        />
        <Route path="/" element={<Navigate to={token ? "/transactions" : "/login"} />} />
      </Routes>
    </Router>
  );
}

export default App;
