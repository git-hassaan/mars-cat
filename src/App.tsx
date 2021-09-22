import React, { useEffect, useState } from 'react';
import { ThemeProvider } from '@material-ui/core/styles';
import { Box } from '@material-ui/core';
import { ThemeConfig, ThemeConfigDark } from './material-ui';
import { Header, EditorMenu, BottomBar } from './components';
import Home from './pages/home/Home';
import './App.css';

function App() {
    const [themeType, setThemeType] = useState(false);

    useEffect(() => {
        console.log(themeType)
    },[themeType])

    return (
        <div className="App">
            <ThemeProvider theme={themeType? ThemeConfigDark:ThemeConfig}>
                <Header setThemeType={setThemeType} themeType={themeType} />
                <Box px={3} py={2}>
                    <EditorMenu />
                    <Home/>
                </Box>
                <BottomBar />
            </ThemeProvider>
        </div>
    );
}

export default App;
