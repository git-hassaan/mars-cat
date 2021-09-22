import React from "react";
import { AppBar, Box, Button, Paper, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tabs, TextField, Typography } from "@material-ui/core";
import useStyles from "./HomeStyles";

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
                <Box pt={2}>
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

  
const SegmentDataBox = () => {
	const classes = useStyles();
    const [value, setValue] = React.useState('tm');

    const handleChange = (event:React.ChangeEvent<{}>, newValue:string) => {
      setValue(newValue);
    };

	return (
		<Box height="100%">
            <Paper className={classes.boxWrap} elevation={1}>
                <Box p={3}>
                    <AppBar className={classes.segmentTabBar} position="static" color="default">
                        <Tabs indicatorColor="primary" textColor="primary" value={value} onChange={handleChange}>
                            <Tab
                                value="tm"
                                label={<Box fontSize="14px" fontFamily="Roboto Medium">TM</Box>}
                                wrapped
                                {...a11yProps('tm')}
                            />
                            <Tab value="tb" label={<Box fontSize="14px" fontFamily="Roboto Medium">TB</Box>} {...a11yProps('tb')} />
                            <Tab value="query" label={<Box fontSize="14px" fontFamily="Roboto Medium">QUERY LOG</Box>} {...a11yProps('query')} />
                        </Tabs>
                    </AppBar>
                    <TabPanel value={value} index="tm">
                        <TableContainer>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell style={{width:'42%'}}>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell align="center" style={{minWidth:40}}>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell>101%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell>80%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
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
                    <TabPanel value={value} index="tb">
                        <Box className={classes.tbFields} display="flex" justifyContent="space-between" position="relative" mb={2}>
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
                    <TabPanel value={value} index="query">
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
            </Paper>
		</Box>
	);
}

export default  React.memo(SegmentDataBox);