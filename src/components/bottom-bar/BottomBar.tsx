import React from 'react';
import { IconButton } from '@material-ui/core';
import {  Accordion, AccordionDetails, AccordionSummary, AppBar, Box, Tab, Tabs } from "@material-ui/core";
import { a11yProps } from 'src/material-ui';
import * as Icons from 'src/material-ui';
import HistoryTab from './HistoryTab';
import QATab from './QATab';
import SearchTab from './SearchTab';
import useStyles from './BottomBarStyles';
import QAReport from './QAReport';

interface IProps{
    expanded: boolean,
    setExpanded: Function
}

const BottomBar = ({expanded, setExpanded}:IProps) => {
    const classes = useStyles();
    const [value, setValue] = React.useState('history');

    const handleChange = (event:React.ChangeEvent<{}>, newValue:string) => {
        if(!expanded){
            setExpanded(true)
        }else{
            event.stopPropagation();
        }
        setValue(newValue);
    };

    return(
        <Box className={classes.footerWrap} position="fixed" bottom={0} left={0} right={0}>
            <Accordion expanded={expanded} onChange={() => setExpanded(!expanded)}>
                <AccordionSummary
                    aria-controls="panel1a-content"
                    id="panel1a-header"
                    className={classes.accordionSummary}
                >
                    <IconButton>
                        {expanded ? <Icons.ExpandMoreIcon className="color_white" />:<Icons.ExpandLessIcon className="color_white" />}
                    </IconButton>
                    <AppBar position="static" color="default">
                        <Tabs indicatorColor="primary" textColor="primary" value={value} onChange={handleChange}>
                            <Tab value="search" label={<Box fontSize="14px" fontFamily="Roboto Medium">CONCORDANCE SEARCH</Box>} {...a11yProps('search')} />
                            <Tab value="history" label={<Box fontSize="14px" fontFamily="Roboto Medium">HISTORY</Box>} wrapped {...a11yProps('history')}/>
                            <Tab value="qa" label={<Box fontSize="14px" fontFamily="Roboto Medium">VERIFY RESULT</Box>} {...a11yProps('qa')} />
                            <Tab value="qaReport" label={<Box fontSize="14px" fontFamily="Roboto Medium">QA</Box>} {...a11yProps('qa_report')} />
                        </Tabs>
                    </AppBar>
                </AccordionSummary>
                <AccordionDetails className={classes.accordionDetails}>
                    <Box width="100%" height={250} overflow="auto" p={2} pt={0}>
                        <HistoryTab value={value} />
                        <QATab value={value} />
                        <SearchTab value={value} />
                        <QAReport value={value} />
                    </Box>
                </AccordionDetails>
            </Accordion>
        </Box>
    )
}

export default React.memo(BottomBar);