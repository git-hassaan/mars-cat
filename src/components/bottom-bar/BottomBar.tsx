import React from 'react';
import { IconButton, TableHead } from '@material-ui/core';
import { Accordion, AccordionDetails, AccordionSummary ,AppBar, Box, Button, Paper, Tab, Table, TableBody, TableCell, TableContainer, TableRow, Tabs, TextField, Typography } from "@material-ui/core";
import ExpandLessIcon from '@material-ui/icons/ExpandLess';
import ExpandMoreIcon from '@material-ui/icons/ExpandMore';
import useStyles from './BottomBarStyles';


function TabPanel(props:any) {
    const { children, value, index, ...other } = props;
  
    return (
        <div
            role="tabpanel"
            hidden={value !== index}
            id={`wrapped-tabpanel-${index}`}
            aria-labelledby={`wrapped-tab-${index}`}
            {...other}
        >
            {value === index && (
                <Box>
                    <Typography>{children}</Typography>
                </Box>
            )}
        </div>
    );
}
  
function a11yProps(index:string) {
    return {
        id: `wrapped-tab-${index}`,
        'aria-controls': `wrapped-tabpanel-${index}`,
    };
}


const BottomBar = () => {
    const classes = useStyles();
    const [value, setValue] = React.useState('history');
    const [expanded, setExpanded] = React.useState(false);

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
                    style={{backgroundColor:'#A6A6A6',color:'#fff'}}
                >
                    <IconButton>
                        {expanded ? <ExpandLessIcon style={{color:'#fff'}} />:<ExpandMoreIcon style={{color:'#fff'}} />}
                    </IconButton>
                    <AppBar position="static" color="default">
                        <Tabs indicatorColor="primary" textColor="primary" value={value} onChange={handleChange}>
                            <Tab value="history" label={<Box fontSize="14px" fontFamily="Roboto Medium">HISTORY</Box>} wrapped {...a11yProps('history')}/>
                            <Tab value="qa" label={<Box fontSize="14px" fontFamily="Roboto Medium">QA CHECK</Box>} {...a11yProps('qa')} />
                            <Tab value="search" label={<Box fontSize="14px" fontFamily="Roboto Medium">CONCORDANCE SEARCH</Box>} {...a11yProps('search')} />
                        </Tabs>
                    </AppBar>
                </AccordionSummary>
                <AccordionDetails style={{padding:0}}>
                    <Box width="100%" p={2}>
                        <TabPanel value={value} index="history">
                            <TableContainer>
                                <Table>
                                    <TableHead>
                                        <TableRow>
                                            <TableCell align="center" style={{width:'13%'}}>Time</TableCell>
                                            <TableCell align="center" style={{width:'30.5%'}}>Source Text</TableCell>
                                            <TableCell align="center" style={{width:'30.5%'}}>Target Text</TableCell>
                                            <TableCell align="center" style={{width:'13%'}}>Task</TableCell>
                                            <TableCell align="center" style={{width:'13%'}}>Editor</TableCell>
                                        </TableRow>
                                    </TableHead>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell>2021-06-16 10:45:44</TableCell>
                                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell>111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation</TableCell>
                                            <TableCell>Translaion</TableCell>
                                            <TableCell>用户名</TableCell>

                                        </TableRow>
                                        <TableRow>
                                            <TableCell>2021-06-16 10:45:44</TableCell>
                                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell>111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation</TableCell>
                                            <TableCell>Translaion</TableCell>
                                            <TableCell>用户名</TableCell>

                                        </TableRow>
                                        <TableRow>
                                            <TableCell>2021-06-16 10:45:44</TableCell>
                                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell>111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation</TableCell>
                                            <TableCell>Translaion</TableCell>
                                            <TableCell>用户名</TableCell>

                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </TabPanel>
                        <TabPanel value={value} index="qa">
                            <Box display="flex" justifyContent="space-between" position="relative" mb={2}>
                                <Box width="calc(100% - 72px)" display="flex" justifyContent="space-between">
                                    <TextField variant="outlined" size="small" placeholder="Source Term" />
                                    <TextField variant="outlined" size="small" placeholder="Source Term" />
                                </Box>
                                <Button size="small" variant="contained" color="primary" disableElevation>Add</Button>
                            </Box>
                            <TableContainer>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell style={{width:'42%'}}>中华人民共和国主席</TableCell>
                                            <TableCell align="center" style={{minWidth:40}}>TB</TableCell>
                                            <TableCell>President of the People’s Republic of China</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>习近平</TableCell>
                                            <TableCell>100%</TableCell>
                                            <TableCell>Xi Jinping</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Box fontSize={12} mt={1.5}>
                                <Box>From：TM name</Box>
                                <Box mt={.5}>Contributor：Translator's name</Box>
                                <Box mt={.5}>Last Modified：2021-06-17 10:23:20</Box>
                            </Box>
                        </TabPanel>
                        <TabPanel value={value} index="search">
                            <TableContainer>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell style={{width:'42%'}}>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell align="center" style={{minWidth:40}}>MT</TableCell>
                                            <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China- CEEC Cooperation</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                            <Box fontSize={12} mt={1.5}>
                                <Box>From：TM name</Box>
                                <Box mt={.5}>Contributor：Translator's name</Box>
                                <Box mt={.5}>Last Modified：2021-06-17 10:23:20</Box>
                            </Box>
                        </TabPanel>
                    </Box>
                </AccordionDetails>
            </Accordion>
        </Box>
    )
}

export default React.memo(BottomBar);