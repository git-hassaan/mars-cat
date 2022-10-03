import React, { useEffect, useReducer, useState } from "react";
import { ThemeProvider } from "@material-ui/core/styles";
import { Box, CssBaseline } from "@material-ui/core";
import {
  ThemeConfig,
  ThemeConfigDark,
  ThemeConfigGreen,
} from "src/material-ui";
import { Header, EditorMenu, BottomBar, Layout } from "src/components";
import { useQuery, useLazyQuery } from "@apollo/client";
import PROJECT_DETAIL from "src/helpers/queries/ProjectDetailsById";
import AppReducer, { initialState } from "../../AppReducer";

// import GetSegments from '../../helpers/custom-hooks/ReturnSegments';

import "../../App.css";

const Home = () => {
  const [themeType, setThemeType] = useState("light");
  const [expanded, setExpanded] = useState(false);
  const [state, dispatch] = useReducer(AppReducer, initialState);
  // const [getProjectDetailById, { data, loading, error }] = useLazyQuery(
  //   PROJECT_DETAIL("202208181660800028")
  // );

  const { data, loading, error } = useQuery(
    PROJECT_DETAIL("202208181660800028")
  );

  // let getSegmentData = GetSegments(data?.getProjectDetailById);

  // if (getSegmentData && getSegmentData?.getFileSegments) { // use segments from backend
  //   console.log('getFileSegments ==> ', getSegmentData?.getFileSegments);
  // }

  // console.log( typeof(data),"graphql data ", data);
  useEffect(() => {
    state.data.map((el: any) => console.log(" ==> ", el.target));
    // console.log("state==> ", state);
  }, [state]);

  useEffect(() => {
    // getProjectDetailById();
    const script2 = document.createElement("script");
    script2.src = "assets/js/marsEditor.js";
    script2.async = true;
    script2.onload = () => scriptLoaded2();
    document.body.appendChild(script2);

    return () => {
      document.body.removeChild(script2);
    };
  }, []);

  const scriptLoaded2 = () => {
    console.log("marsEditor.js is loaded");
  };
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "z" && e.ctrlKey) {
      // @ts-ignore
      dispatch({ type: "UNDO" });
    } else if (e.key === "y" && e.ctrlKey) {
      // @ts-ignore
      dispatch({ type: "REDO" });
    }
  };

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
        {!loading && (
          <Header
            setThemeType={setThemeType}
            themeType={themeType}
            appDispatch={dispatch}
            headerData={data?.getProjectDetailById}
          />
        )}

        <Box
          onKeyDown={handleKeyDown}
          px={3}
          pt={2}
          pb={expanded ? "320px" : 8}
        >
          <EditorMenu appState={state} appDispatch={dispatch} />
          <Layout appState={state} appDispatch={dispatch} />
        </Box>
        <BottomBar
          appState={state}
          appDispatch={dispatch}
          // setExpanded={setExpanded}
          // expanded={state.concordSearch.expanded}
        />
      </ThemeProvider>
    </div>
  );
};

export default Home;
