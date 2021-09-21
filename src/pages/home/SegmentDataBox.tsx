import React from "react";
import { AppBar, Box, Paper, Tab, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Tabs, Typography } from "@material-ui/core";
import useStyles from "./HomeStyles";


function createData(name:any, calories:any, fat:any, carbs:any, protein:any) {
	return { name, calories, fat, carbs, protein };
}
  
const rows = [
	createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
	createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
	createData('Eclair', 262, 16.0, 24, 6.0),
	createData('Cupcake', 305, 3.7, 67, 4.3),
	createData('Gingerbread', 356, 16.0, 49, 3.9),
];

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
          <Box p={3}>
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
		<Box>
            <Paper className={classes.boxWrap} elevation={1}>
                <Box p={3}>
                    <AppBar className={classes.segmentTabBar} position="static" color="default">
                        <Tabs value={value} onChange={handleChange}>
                        <Tab
                            value="tm"
                            label="TM"
                            wrapped
                            {...a11yProps('tm')}
                        />
                        <Tab value="tb" label="TB" {...a11yProps('tb')} />
                        <Tab value="query" label="Query Log" {...a11yProps('query')} />
                        </Tabs>
                    </AppBar>
                    <TabPanel value={value} index="tm">
                        <TableContainer>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell style={{width:'42%'}}>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell align="center" style={{minWidth:50}}>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </TabPanel>
                    <TabPanel value={value} index="tb">
                        <TableContainer>
                            <TableContainer>
                                <Table>
                                    <TableBody>
                                        <TableRow>
                                            <TableCell style={{width:'42%'}}>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell align="center" style={{minWidth:50}}>100%</TableCell>
                                            <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell>100%</TableCell>
                                            <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell>100%</TableCell>
                                            <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                        </TableRow>
                                    </TableBody>
                                </Table>
                            </TableContainer>
                        </TableContainer>
                    </TabPanel>
                    <TabPanel value={value} index="query">
                        <TableContainer>
                            <Table>
                                <TableBody>
                                    <TableRow>
                                        <TableCell style={{width:'42%'}}>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell align="center" style={{minWidth:50}}>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                        <TableCell>100%</TableCell>
                                        <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </TabPanel>
                </Box>
            </Paper>
		</Box>
	);
}

export default  React.memo(SegmentDataBox);