import React from 'react';
import { ThemeProvider } from '@material-ui/core/styles';
import { Header } from './components';
import { ThemeConfig } from './material-ui';
import Home from './pages/home/Home';
import './App.css';

function App() {
    return (
        <div className="App">
            <ThemeProvider theme={ThemeConfig}>
                <Header />
                <Home/>
            </ThemeProvider>
        </div>
    );
}

export default App;
