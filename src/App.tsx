import React, { useEffect, useReducer, useState } from 'react';
import { ThemeProvider } from '@material-ui/core/styles';
import { Box, CssBaseline } from '@material-ui/core';
import { ThemeConfig, ThemeConfigDark } from 'src/material-ui';
import { Header, EditorMenu, BottomBar } from 'src/components';
import AppReducer, { initialState } from './AppReducer';
import Home from 'src/pages/home/Home';
import './App.css';

function App() {
    const [themeType, setThemeType] = useState('light');
    const [expanded, setExpanded] = useState(false);
    // @ts-ignore
    const [state, dispatch] = useReducer(AppReducer, initialState);

    useEffect(() => {
        console.log(state)
    },[state])

    return (
        <div className="App">
            <ThemeProvider theme={themeType==="dark"? ThemeConfigDark:ThemeConfig}>
                <CssBaseline />
                <Header 
                    setThemeType={setThemeType} 
                    themeType={themeType}
                    appDispatch={dispatch} 
                />
                <Box px={3} pt={2} pb={expanded?'320px':8}>
                    <EditorMenu
                        appState={state}
                        appDispatch={dispatch} 
                    />
                    <Home 
                        appState={state}
                        appDispatch={dispatch}
                    />
                </Box>
                <BottomBar setExpanded={setExpanded} expanded={expanded} />
            </ThemeProvider>
        </div>
    );
}

export default App;
