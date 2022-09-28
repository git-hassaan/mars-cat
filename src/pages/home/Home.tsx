import React, { useEffect, useReducer, useState } from "react";
import { ThemeProvider } from "@material-ui/core/styles";
import { Box, CssBaseline } from "@material-ui/core";
import {
    ThemeConfig,
    ThemeConfigDark,
    ThemeConfigGreen,
} from "src/material-ui";
import { Header, EditorMenu, BottomBar, Layout } from "src/components";
import { useQuery } from "@apollo/client";
import PROJECT_DETAIL from "src/helpers/queries/ProjectDetailsById";
import AppReducer, { initialState } from "../../AppReducer";
import "../../App.css";

const Home = () => {
    const [themeType, setThemeType] = useState("light");
    const [expanded, setExpanded] = useState(false);
    const [state, dispatch] = useReducer(AppReducer, initialState);
    const [toggle, setToggle]: any = useState({ seg: "tm", id: 0 });

    let projectId = "202209231663918116";

    const { data, loading, error } = useQuery(
        PROJECT_DETAIL(projectId)
    );

    // let loading = false;
    // let data: any = null;

    useEffect(() => {
        //  console.log("state==> ", state);
    }, [state]);

    // useEffect(() => {
    //     const script2 = document.createElement("script");
    //     script2.src = "assets/js/marsEditor.js";
    //     script2.async = true;
    //     script2.onload = () => scriptLoaded2();
    //     document.body.appendChild(script2);
    //     return () => {
    //         document.body.removeChild(script2);
    //     };
    // }, []);

    // const scriptLoaded2 = () => {
    //     console.log("marsEditor.js is loaded");
    // };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === "z" && e.ctrlKey) {
            // @ts-ignore
            dispatch({ type: "UNDO" });
        } else if (e.key === "y" && e.ctrlKey) {
            // @ts-ignore
            dispatch({ type: "REDO" });
        }
    };

    if (error) {

        console.log('error mes: ', error?.message);
        console.log('error nt: ', error?.networkError);
        console.log('error gr: ', error?.graphQLErrors);
        return <div>
            Error {error?.message}
        </div>
    }

    return (
        <div className="App">
            <ThemeProvider
                theme={
                    themeType === "dark"
                        ? ThemeConfigDark
                        : themeType === "light"
                            ? ThemeConfig
                            : ThemeConfigGreen
                }
            >
                <CssBaseline />
                {(!loading) && <Header
                    setThemeType={setThemeType}
                    themeType={themeType}
                    appDispatch={dispatch}
                    headerData={data?.getProjectDetailById}
                    projectId={projectId}
                />}

                <Box
                    onKeyDown={handleKeyDown}
                    px={3}
                    pt={2}
                    pb={expanded ? "320px" : 8}
                >
                    <EditorMenu appState={state} appDispatch={dispatch} />
                    <Layout toggle={toggle} setToggle={setToggle} appState={state} appDispatch={dispatch} />
                </Box>
                <BottomBar
                    appState={state}
                    appDispatch={dispatch}
                />
            </ThemeProvider>
        </div>
    );
};

export default Home;
