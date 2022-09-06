import React, { useEffect, useReducer, useState } from 'react';
import { useQuery } from '@apollo/client';

// import { ThemeProvider } from '@material-ui/core/styles';
// import { Box, CssBaseline } from '@material-ui/core';
// import { ThemeConfig, ThemeConfigDark, ThemeConfigGreen } from 'src/material-ui';


// import { Header, EditorMenu, BottomBar } from 'src/components';
// import DashboardLayout from 'src/components/layout/DashboardLayout';

import AppReducer, { initialState } from '../../AppReducer';

import PROJECT_DETAIL from 'src/helpers/queries/ProjectDetailsById';


import '../../App.css';


const DashboardPage=()=> {
    const [themeType, setThemeType] = useState('light');
    const [expanded, setExpanded] = useState(false);
    const [state, dispatch] = useReducer(AppReducer, initialState);
    const { data, loading, error } = useQuery(PROJECT_DETAIL('202208181660800028'));

    useEffect(() => {
        console.log(state)
    },[state]);
    useEffect(() => {
        const script2 = document.createElement("script");
        script2.src = "assets/js/marsEditor.js";    
        script2.async = true;
        script2.onload = () => scriptLoaded2();
        document.body.appendChild(script2);
        return () => {
            document.body.removeChild(script2);
        }
    },[]);

    const scriptLoaded2=()=>{
        console.log('marsEditor.js is loaded');
    }
    const handleKeyDown = (e:React.KeyboardEvent) => {
        if((e.key==='z') && e.ctrlKey){
            // @ts-ignore
            dispatch({type: 'UNDO'});
        }else if((e.key==='y') && e.ctrlKey){
            // @ts-ignore
            dispatch({type: 'REDO'});
        }
    }

    return (
        <div className="App">
            {/* <ThemeProvider theme={themeType==="dark"? ThemeConfigDark : (themeType==="light" ? ThemeConfig : ThemeConfigGreen)}>
                <CssBaseline />
                <Header 
                    setThemeType={setThemeType} 
                    themeType={themeType}
                    appDispatch={dispatch} 
                    headerData={data}
                />
                <Box onKeyDown={handleKeyDown} px={3} pt={2} pb={expanded?'320px':8}>
                    <EditorMenu
                        appState={state}
                        appDispatch={dispatch} 
                    />
                    <DashboardLayout 
                        appState={state}
                        appDispatch={dispatch}
                    />
                </Box>
                <BottomBar setExpanded={setExpanded} expanded={expanded} />
            </ThemeProvider> */}
        </div>
    );
}

export default DashboardPage;
