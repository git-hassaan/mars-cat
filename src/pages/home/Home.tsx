import React, { useEffect, useReducer, useState, useRef } from "react";
import { ThemeProvider } from "@material-ui/core/styles";
import { Box, CssBaseline } from "@material-ui/core";
import {
    ThemeConfig,
    ThemeConfigDark,
    ThemeConfigGreen,
} from "src/material-ui";

import Pagination from '@material-ui/lab/Pagination';
import { Header, EditorMenu, BottomBar, Layout } from "src/components";
import { useQuery } from "@apollo/client";
import PROJECT_DETAIL from "src/helpers/queries/ProjectDetailsById";
import AppReducer, { initialState } from "../../AppReducer";
import "../../App.css";
import useStyles from "../../pages/home/HomeStyles";


const Home = () => {
    const classes = useStyles();
    const [themeType, setThemeType] = useState("light");
    const [expanded, setExpanded] = useState(false);
    const [state, dispatch] = useReducer(AppReducer, initialState);
    const textInput: any = useRef(null);
    const [toggle, setToggle]: any = useState({ seg: "tm", id: 0, textInput: textInput });
    const [totalPages, settotalPages] = useState(6);

    const [currentPage, setcurretPage] = useState(1);

    let projectId = "202209231663918116";

    const { data, loading, error } = useQuery(
        PROJECT_DETAIL(projectId)
    );

    // let loading = false;
    // let data: any = null;

    useEffect(() => {
        //   console.log("state==> ", JSON.stringify(state.pagination, null, 4));

        if (state?.pagination && state?.pagination[0]) {
            let totalP = state?.pagination[0]?.totalPages;
            let currentP = state.pagination[0].currentPage;
            settotalPages(parseInt(totalP));
            setcurretPage(currentP);
        }


    }, [state.pagination]);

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

    const handleChangePagination = (e: any, value: number) => {


        setcurretPage(value);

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
                    currentPage={currentPage}
                />}

                <Box
                    onKeyDown={handleKeyDown}
                    px={3}
                    pt={2}
                    pb={expanded ? "320px" : 8}
                >
                    <EditorMenu appState={state} appDispatch={dispatch} />
                    <Layout toggle={toggle} setToggle={setToggle} appState={state} appDispatch={dispatch} />

                    <div className={classes.root}>
                        <Pagination
                            count={totalPages}
                            page={currentPage}
                            onChange={handleChangePagination}
                            shape="rounded" />

                    </div>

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
