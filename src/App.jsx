import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import NavBar from './components/NavBar';
import AppRoutes from './routes/AppRoutes';
import './styles/App.css';

function App() {
    return (
        <Router>
            <div>
                <NavBar />
                <AppRoutes />
            </div>
        </Router>
    );
}

export default App;