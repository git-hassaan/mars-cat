import React, { useEffect, useState } from "react";
import { IconButton } from "@material-ui/core";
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

interface IProps {
    appState: IAppState;
    appDispatch: Function;
}

const BottomBar = ({ appState, appDispatch }: IProps) => {
    const classes = useStyles();
    const [value, setValue] = useState("search");
    const [expanded, setExpanded] = useState(false);
    const { t } = useTranslation();

    const [GetSegmentHistory, { data, error }] = useLazyQuery(
        SEGMENT_HISTORY
    );


    useEffect(() => {

        let tSegmentId = appState.selectedRow?.tSegmentId;
        if (tSegmentId && expanded === true)
            GetSegmentHistory({
                variables: {
                    tSegmentId: tSegmentId
                }
            });
    }, [expanded, appState.selectedRow]);

    const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
        if (!expanded) {
            appState.concordSearch.nav = 0;
            setExpanded(true);
        } else {
            event.stopPropagation();
        }
        setValue(newValue);
    };

    useEffect(() => {
        const temp = appState.concordSearch;
        setExpanded(temp.expanded);
        if (temp.nav === 1) setValue("search");
        else setValue(value);
    }, [appState.concordSearch.text, appState.concordSearch.expanded]);

    if (error) {
        return <div>Error in History {error?.message}</div>
    }

    return (
        <Box
            className={classes.footerWrap}
            position="fixed"
            bottom={0}
            left={'24px'}
            right='calc((100vw - 32%)/2)'
            width={'64.1%'}
        >
            <Accordion
                expanded={expanded}
                onChange={() => {
                    appState.concordSearch.expanded = !appState.concordSearch.expanded;
                    return setExpanded(!expanded);
                }}
                className={classes.btmBarStyles}
            >
                <AccordionSummary
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    className={classes.accordionSummary}
                >
                    <IconButton>
                        {expanded ? (
                            <Icons.ExpandMoreIcon className="color_white" />
                        ) : (
                            <Icons.ExpandLessIcon className="color_white" />
                        )}
                    </IconButton>
                    <AppBar position="static" color="default">
                        <Tabs
                            indicatorColor="primary"
                            textColor="primary"
                            value={value}
                            onChange={handleChange}
                        >
                            <Tab
                                value="search"
                                label={
                                    <Box fontSize="14px" fontFamily="Roboto Medium">
                                        {t('concordanceSearch.title')}
                                    </Box>
                                }
                                {...a11yProps("search")}
                            />
                            <Tab
                                value="history"
                                label={
                                    <Box fontSize="14px" fontFamily="Roboto Medium">
                                        {t('history.title')}
                                    </Box>
                                }
                                wrapped
                                {...a11yProps("history")}
                            />
                            <Tab
                                value="verify"
                                label={
                                    <Box fontSize="14px" fontFamily="Roboto Medium">
                                        {t('verifyResult.title')}
                                    </Box>
                                }
                                {...a11yProps("verify")}
                            />
                            {!appState.user_type.translate && (
                                <Tab
                                    value="qaReport"
                                    label={
                                        <Box fontSize="14px" fontFamily="Roboto Medium">
                                            {t('qa.title')}
                                        </Box>
                                    }
                                    {...a11yProps("qa_report")}
                                />
                            )}
                        </Tabs>
                    </AppBar>
                </AccordionSummary>
                <AccordionDetails className={classes.accordionDetails}>
                    <Box width="100%" height={250} overflow="auto" p={2} pt={0}>
                        <SearchTab
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                        />
                        <HistoryTab
                            value={value}
                            data={data}
                            source={appState?.selectedRow?.source}

                        />
                        <VerifyTab value={value} />
                        <QAReport
                            value={value}
                            appState={appState}
                            appDispatch={appDispatch}
                        />
                    </Box>
                </AccordionDetails>
            </Accordion>
        </Box>
    );
};

export default React.memo(BottomBar);


