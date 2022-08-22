import React, {useState} from "react";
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
    MenuItem,
    IconButton,
} from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";
import { TabPanel } from 'src/material-ui';
import {Dialog, DialogTitle, DialogActions, DialogContent, DialogContentText, Link} from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';

interface IProps{
    value: string
}
  
const QAReport = ({value}:IProps) => {
	const classes = useStyles();

    const [isEdit, setEdit] = React.useState(false);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [disable, setDisable] = React.useState(true);
    const [openRow, setOpenRow] = React.useState(false);

    const [category, setCategory] = useState({
        category_1: false,
        category_2: false,
        category_3: false,
    });

    const [rows, setRows] = useState([
        { id: 1, firstname: "", lastname: "", category: "", severity: "", action: "" },
    ]);

    const handleInputChange = (e:any, index:any) => {
        setDisable(false);
        const { name, value }:any = e.target;
        const list:any = [...rows];
        list[index][name] = value;

        console.log(value, "fr")

        setCategory({
            ...category,
            category_2: e.target.value === 'category_2',
            category_3: e.target.value === 'category_3',
          });

        setRows(list);
        console.log(list, 'list');
    };

    const handleConfirm = () => {
        setShowConfirm(true);
    };

    const handleNo = () => {
        setShowConfirm(false);
    };

    const handleRemoveClick = (i:any) => {
        const list = [...rows];
        list.splice(i, 1);
        setRows(list);
        setShowConfirm(false);
    };

    const handleAdd = () => {
        setRows([
            ...rows,
            {
                id: rows.length + 1, firstname: "",
                lastname: "", category: "", severity: "", action: ""
            },
        ]);
        setEdit(true);
        setShowConfirm(false);
    };

    const handleSave = () => {
        setEdit(!isEdit);
        setRows(rows);
        console.log(openRow," :openRow saved : ", rows);
        setDisable(true);
        setOpenRow(true);
    };


	return (
        <TabPanel value={value} index="qaReport">
            <>
            <Box height="100%">
                <Paper className={classes.boxWrap} elevation={1}>
                    <Box px={3} py={2.25}>

                        <Box className={classes.qaFields} mb={4}>

                            <Table>
                                <TableBody>
                                    <Box>
                                        <Table
                                            className={classes.table}
                                            size="small"
                                            aria-label="a dense table"
                                        >
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>No</TableCell>
                                                    <TableCell>Translation</TableCell>
                                                    <TableCell>Suggested Revision</TableCell>
                                                    <TableCell>Error Category</TableCell>
                                                    <TableCell>Error Severity</TableCell>
                                                    <TableCell>Actions</TableCell>
                                                </TableRow>
                                            </TableHead>

                                            <TableBody>
                                                {rows.map((row, i) => {
                                                return (
                                                    <TableRow>
                                                        {isEdit ? (
                                                        <>
                                                            <TableCell className={classes.cellStyles}>
                                                                <Box>{row.id}</Box>
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <TextField
                                                                    variant='outlined'
                                                                    size="small"
                                                                    fullWidth
                                                                    value={row.firstname}
                                                                    name="firstname"
                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                />
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <TextField
                                                                    variant='outlined'
                                                                    size="small"
                                                                    fullWidth
                                                                    value={row.lastname}
                                                                    name="lastname"
                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                />
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <FormControl className={classes.qaSelect} variant="outlined">
                                                                    <InputLabel id="demo-simple-select-outlined-label">Category</InputLabel>
                                                                    <Select
                                                                        name="category"
                                                                        onChange={(e) => handleInputChange(e, i)}
                                                                    >
                                                                        <MenuItem value="category_1">Category 1</MenuItem>
                                                                        <MenuItem value="category_2">Category 2</MenuItem>
                                                                        <MenuItem value="category_3">Category 3</MenuItem>
                                                                      
                                                                    </Select>
                                                                </FormControl>
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <FormControl className={classes.qaSelect} variant="outlined">
                                                                    <InputLabel id="demo-simple-select-outlined-label">Severity</InputLabel>
                                                                        <Select
                                                                            name="severity"
                                                                            onChange={(e) => handleInputChange(e, i)}
                                                                            label="Severity"
                                                                        >
                                                                            <MenuItem value="severity_1">Severity 1</MenuItem>
                                                                            <MenuItem value="severity_2">Severity 2</MenuItem>
                                                                            <MenuItem value="severity_3">Severity 3</MenuItem>
                                                                        </Select>
                                                                </FormControl>
                                                            </TableCell>

                                                            <TableCell align="center" className={classes.cellStyles}>
                                                                {isEdit ? (
                                                                    <Link
                                                                    component="button"
                                                                    variant="body2"
                                                                    onClick={handleConfirm}
                                                                    >
                                                                        Remove
                                                                    </Link>
                                                                ) : (
                                                                    <Link
                                                                    component="button"
                                                                    variant="body2"
                                                                    onClick={handleConfirm}
                                                                    >
                                                                        Remove
                                                                    </Link>
                                                                )}

                                                                {/* {rows.length !== 0 && (
                                                                <Box mr={1}>
                                                                    {disable ? (
                                                                    <Button variant="contained" color='primary' disabled onClick={handleSave}>
                                                                        Save
                                                                    </Button>
                                                                    ) : (
                                                                    <Button variant="contained" color='primary' onClick={handleSave}>
                                                                        Save
                                                                    </Button>
                                                                    )}
                                                                </Box>
                                                                )} */}



                                                            </TableCell>
                                                        </>
                                                        ) : (
                                                        <>
                                                            <TableCell className={classes.cellStyles}>
                                                                <Box>{row.id}</Box>
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <TextField
                                                                    variant='outlined'
                                                                    size="small"
                                                                    fullWidth
                                                                    value={row.firstname}
                                                                    name="firstname"
                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                />
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <TextField
                                                                    variant='outlined'
                                                                    size="small"
                                                                    fullWidth
                                                                    value={row.lastname}
                                                                    name="lastname"
                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                />
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <FormControl className={classes.qaSelect} variant="outlined">
                                                                    <InputLabel id="demo-simple-select-outlined-label">Category</InputLabel>
                                                                    <Select
                                                                        name="category"
                                                                        onChange={(e) => handleInputChange(e, i)}
                                                                        label="Category"
                                                                    >
                                                                        <MenuItem value="category_1">Category 1</MenuItem>
                                                                        <MenuItem value="category_2">Category 2</MenuItem>
                                                                        <MenuItem value="category_3">Category 3</MenuItem>
                                                                    </Select>
                                                                </FormControl>
                                                            </TableCell>

                                                            <TableCell className={classes.cellStyles}>
                                                                <FormControl className={classes.qaSelect} variant="outlined">
                                                                    <InputLabel id="demo-simple-select-outlined-label">Severity</InputLabel>
                                                                        <Select
                                                                            name="severity"
                                                                            onChange={(e) => handleInputChange(e, i)}
                                                                            label="Severity"
                                                                        >
                                                                            <MenuItem value="severity_1">Severity 1</MenuItem>
                                                                            <MenuItem value="severity_2">Severity 2</MenuItem>
                                                                            <MenuItem value="severity_3">Severity 3</MenuItem>
                                                                        </Select>
                                                                </FormControl>
                                                            </TableCell>

                                                            <TableCell component="th" scope="row">
                                                                {isEdit ? (
                                                                    <Link
                                                                    component="button"
                                                                    variant="body2"
                                                                    onClick={handleConfirm}
                                                                    >
                                                                        Remove
                                                                    </Link>
                                                                ) : (
                                                                    <Link
                                                                    component="button"
                                                                    variant="body2"
                                                                    onClick={handleConfirm}
                                                                    >
                                                                        Remove
                                                                    </Link>
                                                                )}

                                                                {rows.length !== 0 && (
                                                                <Box mr={1}>
                                                                    {disable ? (
                                                                    <Button variant="contained" color='primary' disabled onClick={handleSave}>
                                                                        Save
                                                                    </Button>
                                                                    ) : (
                                                                    <Button variant="contained" color='primary' onClick={handleSave}>
                                                                        Save
                                                                    </Button>
                                                                    )}
                                                                </Box>
                                                                )}
                                                            </TableCell>
                                                        </>
                                                        )}
                                                        
                                                        {showConfirm && (
                                                        <Box>
                                                            <Dialog
                                                                open={showConfirm}
                                                                onClose={handleNo}
                                                                aria-labelledby="alert-dialog-title"
                                                                aria-describedby="alert-dialog-description"
                                                                classes={{ paper: classes.paper}}
                                                            >
                                                                <DialogTitle className={classes.dialogTitle} id="alert-dialog-title">
                                                                    {"Confirm Delete"}
                                                                </DialogTitle>

                                                                <DialogContent className={classes.dialogContent}>
                                                                    <DialogContentText id="alert-dialog-description">
                                                                    Are you sure to delete it?
                                                                    </DialogContentText>
                                                                </DialogContent>

                                                                <DialogActions className={classes.dialogActions}>
                                                                        <Button
                                                                        onClick={() => handleRemoveClick(i)}
                                                                        color="primary"
                                                                        variant='contained'
                                                                        autoFocus
                                                                    >
                                                                        Yes
                                                                    </Button>
                                                                    <Button
                                                                        onClick={handleNo}
                                                                        autoFocus
                                                                    >
                                                                        No
                                                                    </Button>
                                                                </DialogActions>
                                                                 
                                                            </Dialog>
                                                        </Box>
                                                        )}
                                                    </TableRow>
                                                );
                                                })}
                                            </TableBody>
                                        </Table>
                                    </Box>
                                </TableBody>
                            </Table>

                            <Box>
                                <Box>
                                    {isEdit ? (
                                    <Box style={{ display: "flex", justifyContent: "space-between"}}>
                                        <Box display="flex">
                                            <IconButton onClick={handleAdd}>
                                                <AddIcon style={{ color: "#4b8ac7" }} fontSize={'medium'}/>
                                            </IconButton>
                                        </Box>

                                        <Box display="flex">
                                            
                                        </Box>
                                    </Box>
                                    ) : (
                                    <Box style={{ display: "flex", justifyContent: "space-between"}}>
                                        <Box>
                                            <IconButton onClick={handleAdd}>
                                                <AddIcon style={{ color: "#4b8ac7" }} fontSize={'medium'}/>
                                            </IconButton>
                                            {/* <Button variant='contained' onClick={handleEdit}>
                                                Edit
                                            </Button> */}
                                        </Box>
                                    </Box>
                                    )}
                                </Box>
                            </Box>
                            
                        </Box>
                        
                    </Box>
                </Paper>
            </Box>
            </>
        </TabPanel>
	);
}

export default  React.memo(QAReport);