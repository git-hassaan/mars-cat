import React, { useEffect, useState } from "react";
import { Button, CircularProgress, IconButton, MenuItem, Select, TextField, Typography } from "@material-ui/core";
import {
    Accordion,
    AccordionDetails,
    AccordionSummary,
    AppBar,
    Box,
    Tab,
    Tabs,
} from "@material-ui/core";
import { a11yProps } from "src/material-ui";
import * as Icons from "src/material-ui";
import HistoryTab from "./HistoryTab";
import VerifyTab from "./VerifyTab";
import SearchTab from "./SearchTab";
import useStyles from "./BottomBarStyles";
import QAReport from "./QAReport";
import { IAppState } from "src/interfaces";

import { useLazyQuery } from "@apollo/client";
import SEGMENT_HISTORY from "src/helpers/queries/GetSegmentHistory";
import { useTranslation } from "react-i18next";
import SearchIcon from '@material-ui/icons/Search';
import HistoryIcon from '@material-ui/icons/History';
import ChatBubbleIcon from '@material-ui/icons/ChatBubble';
import WarningIcon from '@material-ui/icons/Warning';
import PlaylistAddCheckOutlinedIcon from '@material-ui/icons/PlaylistAddCheckOutlined';
import Comments from "./Comments";

import SkipNextOutlinedIcon from '@material-ui/icons/SkipNextOutlined';
import PlayArrowOutlinedIcon from '@material-ui/icons/PlayArrowOutlined';
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";
import TmTb from "./TmTb";
import QueryLog from "./QueryLog";
import LiveHelpOutlinedIcon from '@material-ui/icons/LiveHelpOutlined';
import MessageIcon from '@material-ui/icons/Message';
import { GoDotFill } from "react-icons/go";


interface IProps {
    appState: IAppState;
    appDispatch: Function;
    expanded: any;
    setExpanded: any;
    headerData: any;
    verify: any;
    setcurretPage: Function;
    setTempPage: Function;
    setSearchedId: Function;
    currentPage: any;
    totalPages: any;
    rowsPerPage: any;
    setRowsPerPage: Function;
    tbRowData: any;
    actionState: any;
    toggle: any;
    setToggle: any;
    toggleTabs: any;
    isNumber: any;
    setIsNumber: any;
    recallTM: any
}

const BottomBar = ({ appState, appDispatch, expanded, setExpanded, headerData, verify, setcurretPage, recallTM, setTempPage,
    setSearchedId, currentPage, totalPages, rowsPerPage, setRowsPerPage, tbRowData, actionState, toggle, setToggle,
    toggleTabs, isNumber, setIsNumber }: IProps) => {
    const classes = useStyles();
    const [value, setValue] = useState("tmtb");
    const { t } = useTranslation();

    const [selectedPageNumber, setSelectedPageNumber]: any = useState(1);
    const [isMouseDown, setIsMouseDown] = useState(false);

    const [height, setHeight] = useState(305); // initial height
    const [isResizing, setIsResizing] = useState(false);
    const [startY, setStartY] = useState(0);
    const [startHeight, setStartHeight] = useState(305); // initial height
    const [preventToggle, setPreventToggle] = useState(false); // New state to prevent toggle
    const [qlInput, setQlInput] = useState("");
    const [isEdit, setEdit] = React.useState(0);

    const { selectedObj } = useSelectedObj();

    const [GetSegmentHistory, { data, loading: loadingHistoryTab, error }] = useLazyQuery(
        SEGMENT_HISTORY, { fetchPolicy: 'no-cache' }
    );

    useEffect(() => {
        let tl = appState.selectedLanguage;
        let sourceSegmentId = selectedObj?.selectedRow?.sSegmentId;

        if (sourceSegmentId && expanded && value === "history") {
            GetSegmentHistory({
                variables: {
                    sourceSegmentId: sourceSegmentId,
                    tl: tl
                }
            });
        }

        // if (sourceSegmentId && expanded === true)

    }, [expanded, selectedObj?.selectedRow, appState.selectedLanguage, appState.hitHistory, value]);

    useEffect(() => {
        setSelectedPageNumber(currentPage)
    }, [currentPage])

    useEffect(() => {
        if (appState.concordSearch.expanded) {
            setValue("search");
            setExpanded(true);
        }
    }, [appState.concordSearch.text, appState.concordSearch.expanded]);

    useEffect(() => {
        if (toggle.seg != "") {
            setExpanded(true);
            setValue(toggle.seg);
            setQlInput("");
            setEdit(0);
        }
    }, [toggle.seg, toggleTabs]);

    const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
        if (!expanded) {
            setExpanded(true);
        } else {
            event.stopPropagation();
        }

        appDispatch({ type: 'TOGGLE_CONCORDANCE', payload: newValue === 'search' });
        setValue(newValue);
    };

    useEffect(() => {
        window.addEventListener("mousemove", handleMouseMove);
        window.addEventListener("mouseup", handleMouseUp);
        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
            window.removeEventListener("mouseup", handleMouseUp);
        };
    }, [isResizing]);

    // Listen for window resize events to adjust height on resolution change or zoom
    useEffect(() => {
        window.addEventListener("resize", handleResize);
        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    const getTabStyle = (tabValue: any) => {
        return {
            color: value === tabValue ? '#F77D3D' : '#00000099',
        };
    };

    const getTabLabelStyle = (tabValue: any) => {
        return {
            fontSize: '13px',
            fontFamily: 'Roboto Medium',
            marginLeft: '4px',
            color: value === tabValue ? '#F77D3D' : '#00000099',
        };
    };

    const handlePagination = (pageNumber: number) => {
        appDispatch({ type: "RESET_HISTORY" })
        setTempPage(pageNumber)
        window.scrollTo(0, 0);
    }

    const handlePageEnter = () => {
        if (selectedPageNumber >= 1 && selectedPageNumber <= totalPages) {
            appDispatch({ type: "RESET_HISTORY" })
            setTempPage(Number(selectedPageNumber))
            window.scrollTo(0, 0);
        }
    };

    const handlePaginationInput = (e: any) => {
        const value = e.target.value;
        const re = /^[0-9\b]+$/;
        if (value === '') {
            setSelectedPageNumber("")
        }
        if (re.test(value) && value <= totalPages) {
            setSelectedPageNumber(value)
        }
    };


    const handleMouseDown = (e: any) => {
        if (preventToggle) {
            setPreventToggle(!preventToggle)
        }
        setIsResizing(true);
        setStartY(e.clientY);
        setStartHeight(height);
    };

    const handleMouseMove = (e: any) => {
        if (isResizing) {
            const replaceDiv = document.getElementById("replace-search");
            if (replaceDiv) {
                const replaceDivRect = replaceDiv.getBoundingClientRect();
                const replaceDivTop = replaceDivRect.bottom;
                const newHeight = startHeight + (startY - e.clientY);
                const allowedMaxHeight = window.innerHeight - replaceDivTop;
                const calculatedHeight = Math.max(304, Math.min(allowedMaxHeight, newHeight));

                setHeight(calculatedHeight);
            } else {
                const virtualizedTable = document.getElementById("virtualized-table");
                if (virtualizedTable) {
                    const virtualizedTableRect = virtualizedTable.getBoundingClientRect();
                    const virtualizedTableTop = virtualizedTableRect.top;
                    const newHeight = startHeight + (startY - e.clientY);
                    const allowedMaxHeight = window.innerHeight - virtualizedTableTop;
                    const calculatedHeight = Math.max(304, Math.min(allowedMaxHeight, newHeight));
                    setHeight(calculatedHeight);
                }
            }
        }
        setPreventToggle(true);
    };

    const handleMouseUp = () => {
        setIsResizing(false);
    };


    const handlAccordionChange = () => {
        if (!isResizing && !preventToggle) {
            setExpanded(!expanded);
        }
    }

    const handleResize = () => {
        const replaceDiv = document.getElementById("replace-search");
        if (replaceDiv) {
            const replaceDivRect = replaceDiv.getBoundingClientRect();
            const allowedMaxHeight = window.innerHeight - replaceDivRect.bottom - 37;
            setHeight((prevHeight) => Math.min(prevHeight, allowedMaxHeight));
        }
    };

    if (error && value === "history") {
        return <div>Error in History {error?.message}</div>
    }

    const handleChangeRowsPerPage = (event: any) => {
        appDispatch({ type: "RESET_HISTORY" })
        setRowsPerPage(parseInt(event?.target.value));
        setTempPage(1);
        // setcurretPage(1);
        setTimeout(() => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
        }, 500);
    };

    return (
        <Box className={classes.footerWrap}>


            <Accordion
                expanded={expanded}
                onChange={(event) => {
                    if (!(event.target as HTMLElement).closest(`.${classes.root}`)) {
                        handlAccordionChange();
                    }
                }}
                className={classes.btmBarStyles}
                style={{ height: expanded ? height + "px" : "54px" }}
            >

                <AccordionSummary
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    className={classes.accordionSummary}
                    onMouseDown={handleMouseDown}
                    style={{ cursor: expanded ? "n-resize" : "pointer" }}

                >
                    <IconButton className={classes.expandIconStyle}>
                        {expanded ? (
                            <Icons.ExpandMoreIcon className={classes.expandIcon} />
                        ) : (
                            <Icons.ExpandLessIcon className={classes.expandIcon} />
                        )}
                    </IconButton>
                    <AppBar position="static" color="default" style={{ backgroundColor: 'transparent' }}>
                        <Tabs
                            indicatorColor="primary"
                            textColor="primary"
                            value={value}
                            onChange={(event, newValue) => {
                                if (!(event.target as HTMLElement).closest(`.${classes.root}`)) {
                                    handleChange(event, newValue);
                                }
                            }}
                            className={classes.tabs}
                        >


                            <Tab
                                value="tmtb"
                                label={
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('tmtb')}>
                                        {value === 'tmtb' ?
                                            <img className={classes.tabIcon} src="/assets/images/Simplification.svg" alt="tmtb" />
                                            :
                                            <img className={classes.tabIcon} src="/assets/images/tmtb.svg" alt="tmtb" />
                                        }

                                        <span style={getTabLabelStyle('tmtb')}>
                                            TM | TB
                                        </span>

                                        {appState.notifications.translation &&
                                            <Box className={classes.notification}>
                                                <GoDotFill style={{ fontSize: '11px', }} />
                                            </Box>
                                        }

                                    </Box>
                                }
                                {...a11yProps("tmtb")}
                            />

                            <Tab
                                value="queryLog"
                                label={
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('queryLog')}>
                                        <LiveHelpOutlinedIcon className={classes.tabIcon} fontSize="small" style={{ color: getTabStyle('queryLog').color }} />
                                        <span style={getTabLabelStyle('queryLog')}>
                                            Query Log
                                        </span>
                                        {appState.notifications.queryLog &&
                                            <Box className={classes.qlNotification}>
                                                <GoDotFill style={{ fontSize: '11px', }} />
                                            </Box>
                                        }
                                    </Box>
                                }
                                {...a11yProps("queryLog")}
                            />

                            <Tab
                                value="search"
                                label={
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('search')}>
                                        <SearchIcon className={classes.tabIcon} fontSize="small" style={{ color: getTabStyle('search').color }} />
                                        <span style={getTabLabelStyle('search')}>
                                            {t('concordanceSearch.title')}
                                        </span>
                                    </Box>
                                }
                                {...a11yProps("search")}
                            />
                            <Tab
                                value="history"
                                label={
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('history')}>
                                        <HistoryIcon className={classes.tabIcon} fontSize="small" style={{ color: getTabStyle('history').color }} />
                                        <span style={getTabLabelStyle('history')}>
                                            {t('history.title')}
                                        </span>
                                    </Box>
                                }
                                wrapped
                                {...a11yProps("history")}
                            />
                            <Tab
                                value="verify"
                                label={
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('verify')}>
                                        <WarningIcon className={classes.tabIcon} fontSize="small" style={{ color: getTabStyle('verify').color }} />
                                        <span style={getTabLabelStyle('verify')}>
                                            {t('verifyResult.title')}
                                        </span>
                                    </Box>
                                }
                                {...a11yProps("verify")}
                            />
                            {(appState.selectedService.code == "proofreading" || appState.mtpeService) ? (
                                <Tab
                                    value="qaReport"
                                    label={
                                        <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('qaReport')}>
                                            <PlaylistAddCheckOutlinedIcon className={classes.tabIcon} fontSize="small" style={{ color: getTabStyle('qaReport').color }} />
                                            <span style={getTabLabelStyle('qaReport')}>
                                                {t('qa.title')}
                                            </span>
                                        </Box>
                                    }
                                    {...a11yProps("qa_report")}
                                />
                            ) : ''}

                            {/* make it conditional for projects with comments only */}
                            <Tab
                                value="comments"
                                label={
                                    <Box display={'flex'} justifyContent={'space-between'} alignItems={'center'} style={getTabStyle('comments')}>
                                        <ChatBubbleIcon className={classes.tabIcon} fontSize="small" style={{ color: getTabStyle('comments').color }} />
                                        <span style={getTabLabelStyle('comments')}>
                                            {t('comments.title')}
                                        </span>
                                        {appState.notifications.reference &&
                                            <Box className={classes.qlNotification}>
                                                <GoDotFill style={{ fontSize: '11px' }} />
                                            </Box>
                                        }
                                    </Box>
                                }
                                {...a11yProps("comments")}
                            />

                            {/* Pagination */}
                            {appState.data && appState.data.length > 0 && appState.data[0].source !== "" &&
                                <div className={classes.root} style={{ backgroundColor: "white", position: 'absolute', right: 0, }} >
                                    <Box className={classes.pagination}>
                                        <IconButton
                                            size="small"
                                            onClick={() => handlePagination(1)}
                                            disabled={currentPage === 1}
                                            style={{ opacity: currentPage !== 1 ? 1 : 0.5 }}
                                        >
                                            <SkipNextOutlinedIcon style={{ transform: 'rotate(180deg)', fontSize: '24px' }} />
                                        </IconButton>
                                        <Button
                                            style={{ color: "#f77d3d", opacity: currentPage !== 1 ? 1 : 0.5, fontSize: '14px !important' }}
                                            size="small"
                                            disabled={currentPage === 1}
                                            variant="text"
                                            onClick={() => handlePagination(currentPage - 1)}
                                        >
                                            <Box className={classes.paginationBtn}>
                                                <PlayArrowOutlinedIcon style={{ color: '#f77d3d', fontSize: '22px', transform: 'rotate(180deg)' }} />
                                                <Typography className={classes.paginationLabels}>Previous</Typography>
                                            </Box>
                                        </Button>
                                        <Box className={classes.pagination} paddingX={2}>
                                            <TextField
                                                className={classes.paginagtionInput}
                                                variant="outlined"
                                                value={selectedPageNumber}
                                                onChange={(e: any) => handlePaginationInput(e)}
                                                onKeyDown={(e) => {
                                                    if (e.key === "Enter") {
                                                        handlePageEnter();
                                                    }
                                                }}
                                            />
                                            <Typography style={{ marginRight: 2, fontSize: 12 }}>
                                                of {totalPages}
                                            </Typography>
                                        </Box>
                                        <Button
                                            style={{ color: "#f77d3d", opacity: currentPage !== totalPages ? 1 : 0.5 }}
                                            size="small"
                                            disabled={currentPage === totalPages}
                                            variant="text"
                                            onClick={() => handlePagination(currentPage + 1)}
                                        >
                                            <Box className={classes.paginationBtn}>
                                                <Typography className={classes.paginationLabels}>Next</Typography>
                                                <PlayArrowOutlinedIcon style={{ color: '#f77d3d', fontSize: '22px', }} />
                                            </Box>
                                        </Button>
                                        <IconButton
                                            size="small"
                                            onClick={() => handlePagination(totalPages)}
                                            disabled={currentPage === totalPages}
                                            style={{ opacity: currentPage !== totalPages ? 1 : 0.5 }}
                                        >
                                            <SkipNextOutlinedIcon style={{ fontSize: '24px' }} />
                                        </IconButton>
                                        <Box sx={{ padding: '0 10px' }}>
                                            <TextField
                                                select
                                                variant="outlined"
                                                className={classes.rowsPerPageInput}
                                                value={rowsPerPage}
                                                onChange={e => { handleChangeRowsPerPage(e) }}
                                                inputProps={{
                                                    name: 'Rows',
                                                    id: 'outlined-age-native-simple',
                                                }}
                                            >
                                                <MenuItem value={100} style={{ fontSize: '14px' }}>100</MenuItem>
                                                <MenuItem value={250} style={{ fontSize: '14px' }}>250</MenuItem>
                                                <MenuItem value={500} style={{ fontSize: '14px' }}>500</MenuItem>
                                            </TextField>
                                        </Box>
                                    </Box>
                                </div>
                            }

                        </Tabs>
                    </AppBar>
                </AccordionSummary>
                <AccordionDetails className={classes.accordionDetails}>
                    <Box width="100%" pt={0}>
                        <TmTb
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                            headerData={headerData}
                            expanded={expanded}
                            height={height}
                            tbRowData={tbRowData}
                            actionState={actionState}
                            isNumber={isNumber}
                            setIsNumber={setIsNumber}
                            recallTM={recallTM}
                        />

                        <QueryLog
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                            headerData={headerData}
                            expanded={expanded}
                            height={height}
                            toggle={toggle}
                            setToggle={setToggle}
                            qlInput={qlInput}
                            setQlInput={setQlInput}
                            isEdit={isEdit}
                            setEdit={setEdit}
                        />

                        <SearchTab
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                            headerData={headerData}
                            expanded={expanded}
                            height={height}
                        />
                        <HistoryTab
                            value={value}
                            data={data}
                            source={selectedObj?.selectedRow?.source}
                            loadingHistoryTab={loadingHistoryTab}
                            expanded={expanded}
                            height={height}
                            sourceLanguage={headerData?.sl?.code}
                            targetLanguague={appState.selectedLanguage}
                        />
                        <VerifyTab
                            headerData={headerData}
                            appState={appState}
                            verify={verify}
                            value={value}
                            appDispatch={appDispatch}
                            expanded={expanded}
                            setcurretPage={setcurretPage}
                            setTempPage={setTempPage}
                            setSearchedId={setSearchedId}
                            height={height}
                        />
                        <QAReport
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                            headerData={headerData}
                            expanded={expanded}
                            height={height}

                        />
                        <Comments
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                            expanded={expanded}
                            setSearchedId={setSearchedId}
                            height={height}
                        />
                    </Box>
                </AccordionDetails>
            </Accordion>
        </Box >
    );
};

export default React.memo(BottomBar);

