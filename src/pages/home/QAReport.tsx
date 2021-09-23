import React from "react";
import {Box,
    Paper,
    Table,
    TableContainer,
    Typography,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem
} from "@material-ui/core";
import useStyles from "./HomeStyles";

  
const QAReport = () => {
	const classes = useStyles();
    const [age, setAge] = React.useState('');

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>) => {
        // @ts-ignore
        setAge(event.target.value);
    };

	return (
		<Box height="100%">
            <Paper className={classes.boxWrap} elevation={1}>
                <Box px={3} py={2.25}>
                    <Box mb={1} display="flex" justifyContent="space-between">
                        <Typography style={{fontSize:15,fontFamily:'Roboto Medium'}}>QA Report</Typography>
                    </Box>
                    <Box className={classes.qaFields} mb={4}>
                        <Box>
                            <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
                                <Box width="calc(100% - 126px)">
                                    <TextField variant="outlined" size="small" placeholder="Source Term" />
                                </Box>
                                <Box width={110}>
                                    <FormControl className={classes.qaSelect} variant="outlined">
                                        <InputLabel id="demo-simple-select-outlined-label">Category</InputLabel>
                                        <Select
                                            value={age}
                                            // @ts-ignore
                                            onChange={handleChange}
                                            label="Category"
                                        >
                                            <MenuItem value="">
                                                <em>None</em>
                                            </MenuItem>
                                            <MenuItem value={10}>Category 1</MenuItem>
                                            <MenuItem value={20}>Category 2</MenuItem>
                                            <MenuItem value={30}>Category 3</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Box>
                            </Box>
                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                <Box width="calc(100% - 126px)">
                                    <TextField variant="outlined" size="small" placeholder="Source Term" />
                                </Box>
                                <Box width={110}>
                                    <FormControl className={classes.qaSelect} variant="outlined">
                                        <InputLabel id="demo-simple-select-outlined-label">Severity</InputLabel>
                                        <Select
                                            value={age}
                                            // @ts-ignore
                                            onChange={handleChange}
                                            label="Severity"
                                        >
                                            <MenuItem value="">
                                                <em>None</em>
                                            </MenuItem>
                                            <MenuItem value={10}>Severity 1</MenuItem>
                                            <MenuItem value={20}>Severity 2</MenuItem>
                                            <MenuItem value={30}>Severity 3</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Box>
                            </Box>
                            <Typography style={{fontSize:13,margin:'8px 0 16px'}}>* Double click a segment to fill in the content</Typography>
                        </Box>
                        <Button size="small" variant="contained" color="primary" disableElevation>Create</Button>
                    </Box>
                    <TableContainer>
                        <Table className={classes.qaReportTable}>
                            <TableHead>
                                <TableRow>
                                    <TableCell align="center">Translation</TableCell>
                                    <TableCell align="center">Revision</TableCell>
                                    <TableCell align="center">第三列</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                <TableRow>
                                    <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    <TableCell></TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation</TableCell>
                                    <TableCell></TableCell>
                                </TableRow>
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
		</Box>
	);
}

export default  React.memo(QAReport);