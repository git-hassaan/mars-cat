import React, { useEffect, useReducer, useState, useRef, Suspense } from "react";
import { ThemeProvider } from "@material-ui/core/styles";
import { Box, CssBaseline } from "@material-ui/core";
import {
    ThemeConfig,
    ThemeConfigDark,
    ThemeConfigGreen,
} from "src/material-ui";
import { Header, EditorMenu, Layout } from "src/components";
import { useLazyQuery } from "@apollo/client";
import PROJECT_DETAIL from "src/helpers/queries/ProjectDetailsById";
import AppReducer, { initialState } from "../../AppReducer";
import "../../App.css";
import ActionReducer, { intialState } from "../../components/editor-menu/ActionReducer";
import GET_FILE_PROGRESS from "src/helpers/queries/GetFileProgress";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";

const Home = () => {
    const [themeType, setThemeType] = useState("light");
    const [state, dispatch] = useReducer(AppReducer, initialState);
    const textInput: any = useRef(null);
    const [toggle, setToggle]: any = useState({ seg: "", id: 0, textInput: textInput });
    const [toggleTabs, setToggleTabs] = useState(false);
    const [tbRowData, setTbRowData] = useState({
        source: "",
        target: "",
        comment: ""
    });
    const [selectedFrom, setSelectedFrom]: any = useState('');
    const [totalPages, settotalPages] = useState(6);
    const [currentPage, setcurretPage] = useState(1);
    const [rowsPerPage, setRowsPerPage]: any = React.useState(100);
    const { selectedObj, handleSelect } = useSelectedObj();

    const [tempPage, setTempPage] = useState(1);
    const [actionState, actionDispatch] = useReducer(ActionReducer, intialState);
    // const [scrollValue, setScrollValue]: any = useState(0);
    const [expanded, setExpanded] = useState(true);
    const [verify, setVerify] = useState(false);
    const [searchedId, setSearchedId] = useState(0);
    const [notConfirmed, setNotConfirmed] = useState(false);
    const [preTranslateStatus, setPreTranslateStatus]: any = useState(0);
    const [preTranslationValue, setPretranslationValue] = useState(100);
    const [recallTM, setRecallTM] = useState(false);

    const [splitLimitAlert, setSplitLimitAlert] = useState(false);
    const [splitError, setSplitError] = useState("");
    const [skipNextFocusUpdate, setSkipNextFocusUpdate] = useState(false)

    let [projectId, setProjectId] = useState("");

    const [GetProjectDetailById, { data, error }] = useLazyQuery(
        PROJECT_DETAIL
    );

    const [GetFileProgress, { data: progressData }] = useLazyQuery(
        GET_FILE_PROGRESS, { fetchPolicy: 'no-cache' }
    );

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };

    useEffect(() => {
        let id = window.location.href.split('?projectId=')[1].split('&')[0];
        if (id != "" && typeof id != "undefined") {
            setProjectId(id);
        }

        if (getQueryParam('mtpe')) {
            dispatch({
                type: "MTPE_SERVICE",
                payload: parseInt(getQueryParam('mtpe') + "")
            })
        }

    }, [window.location.href]);

    useEffect(() => {
        if (state?.pagination && state?.pagination) {
            let totalP = state?.pagination?.totalPages;
            let currentP = state.pagination.currentPage;
            settotalPages(parseInt(totalP));
            setcurretPage(currentP);
        }
    }, [state.pagination]);

    useEffect(() => {
        let id = getQueryParam('id');
        let isRO = getQueryParam('ro');
        let role = getQueryParam('role');

        let fileId = getQueryParam('fileId');
        let tl = getQueryParam('tl');
        let type = getQueryParam('type');

        let startVal = getQueryParam('start');

        let endVal = getQueryParam('end');

        let start = null;
        let end = null;
        if (typeof startVal != "undefined" && startVal) {
            start = parseInt(startVal);
        }
        if (typeof endVal != "undefined" && endVal) {
            end = parseInt(endVal);
        }

        if (id) {
            setProjectId(id);
            GetProjectDetailById({
                variables: {
                    id: id,
                    readonly: isRO == "1" ? 1 : 0,
                    role: role,
                    fileId: fileId + "",
                    tl: tl ? tl : "",
                    service: type?.toLowerCase(),
                    swId: parseInt(getQueryParam('swId') + ""),
                    start: start,
                    end: end,
                    jobId: getQueryParam('jobId') ? parseInt(getQueryParam('jobId') + "") : null
                }
            });

        } else if (projectId !== "") {
            GetProjectDetailById({
                variables: {
                    id: projectId,
                    readonly: isRO == "1" ? 1 : 0,
                    role: role,
                    fileId: fileId + "",
                    tl: tl ? tl : "",
                    service: type?.toLowerCase(),
                    swId: parseInt(getQueryParam('swId') + ""),
                    start: start,
                    end: end,
                    jobId: getQueryParam('jobId') ? parseInt(getQueryParam('jobId') + "") : null
                }
            });
        }

    }, [projectId]);

    const scrollIntoDOM = async (rowId: any) => {
        if (state.translationDataLoading === false && state.data) {
            const selectedRowIndex = state.data.findIndex((row: any) => row.id === rowId);
            const targetScrollTop = selectedRowIndex * 50;
            const container = document.getElementById('virtualized-table');

            if (targetScrollTop >= 0 && container) {
                await new Promise<void>((resolve) => {
                    container.scrollTo({
                        top: targetScrollTop,
                        behavior: 'smooth',
                    });
                    const checkRowInDOM = () => {
                        const isRowInDOM = document.getElementById('custom-editor' + rowId);
                        if (isRowInDOM) {
                            resolve();
                        } else {
                            requestAnimationFrame(checkRowInDOM);
                        }
                    };
                    checkRowInDOM();
                });
            }
        }
    }

    const handleKeyDown = (e: React.KeyboardEvent) => {
        const isUndo = e.key === "z" && e.ctrlKey;
        const isRedo = e.key === "y" && e.ctrlKey;
        // @ts-ignore
        const dispatchAction = () => dispatch({ type: isUndo ? "UNDO" : "REDO", payload: { selectedObj, handleSelect } });

        if (isUndo || isRedo) {
            const undoRowId = state.undoHistory[state.undoHistory.length - 1]?.id;
            const isRowInDOM = !!document.getElementById(`custom-editor${undoRowId}`);
            if (!isRowInDOM) {
                scrollIntoDOM(undoRowId).then(dispatchAction);
            } else {
                dispatchAction();
            }
        }
    };

    return (
        <Suspense fallback="loading">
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
                    {(data && data?.getProjectDetailById && data?.getProjectDetailById?.files && projectId) ? <Header
                        GetFileProgress={GetFileProgress}
                        progressData={progressData}
                        setThemeType={setThemeType}
                        themeType={themeType}
                        appDispatch={dispatch}
                        appState={state}
                        //  actionDispatch={actionDispatch}
                        headerData={data && data?.getProjectDetailById}
                        projectId={projectId}
                        currentPage={currentPage}
                        // userType={userType}
                        rowsPerPage={rowsPerPage}
                        verify={verify}
                        searchedId={searchedId}
                        setRecallTM={setRecallTM}
                    /> : <div></div>}

                    <Box className={expanded ? "handleBottom" : ''} onKeyDown={handleKeyDown}>
                        <>
                            <EditorMenu
                                appState={state}
                                appDispatch={dispatch}
                                actionDispatch={actionDispatch}
                                actionState={actionState}
                                headerData={data?.getProjectDetailById}
                                verify={verify}
                                setVerify={setVerify}
                                setNotConfirmed={setNotConfirmed}
                                setTempPage={setTempPage}
                                setPreTranslateStatus={setPreTranslateStatus}
                                rowsPerPage={rowsPerPage}
                                searchedId={searchedId}
                                currentPage={currentPage}
                                preTranslationValue={preTranslationValue}
                                setPretranslationValue={setPretranslationValue}
                                splitLimitAlert={splitLimitAlert}
                                setSplitLimitAlert={setSplitLimitAlert}
                                splitError={splitError}
                                setSplitError={setSplitError}
                                setSkipNextFocusUpdate={setSkipNextFocusUpdate}
                                toggle={toggle}
                                setToggle={setToggle}
                                setToggleTabs={setToggleTabs}
                                toggleTabs={toggleTabs}
                                selectedFrom={selectedFrom}

                            />
                            {/* <Layout
                                fileProgress={getQueryParam('type')?.toLowerCase() === "translation" || getQueryParam('mtpe') === "1" ? progressData?.getFileProgress?.percentTranslated : progressData?.getFileProgress?.percentReviewed}
                                toggle={toggle}
                                setToggle={setToggle}
                                toggleTabs={toggleTabs}
                                setToggleTabs={setToggleTabs}
                                appState={state}
                                appDispatch={dispatch}
                                actionDispatch={actionDispatch}
                                totalPages={totalPages}
                                currentPage={currentPage}
                                setcurretPage={setcurretPage}
                                tempPage={tempPage}
                                setTempPage={setTempPage}
                                tbRowData={tbRowData}
                                setTbRowData={setTbRowData}
                                headerData={data?.getProjectDetailById}
                                rowsPerPage={rowsPerPage}
                                setRowsPerPage={setRowsPerPage}
                                projectId={projectId}
                                expanded={expanded}
                                setExpanded={setExpanded}
                                actionState={actionState}
                                verify={verify}
                                notConfirmed={notConfirmed}
                                setNotConfirmed={setNotConfirmed}
                                setSearchedId={setSearchedId}
                                preTranslateStatus={preTranslateStatus}
                                setPreTranslateStatus={setPreTranslateStatus}
                                tmInProgress={progressData}
                                searchedId={searchedId}
                                GetFileProgress={GetFileProgress}
                                preTranslationValue={preTranslationValue}
                                recallTM={recallTM}
                                setPretranslationValue={setPretranslationValue}
                                splitLimitAlert={splitLimitAlert}
                                setSplitLimitAlert={setSplitLimitAlert}
                                splitError={splitError}
                                setSplitError={setSplitError}
                                skipNextFocusUpdate={skipNextFocusUpdate}
                                setSkipNextFocusUpdate={setSkipNextFocusUpdate}
                                selectedFrom={selectedFrom}
                                setSelectedFrom={setSelectedFrom}
                            /> */}
                        </>
                    </Box>
                </ThemeProvider>
            </div>
        </Suspense>
    );
};

export default Home;