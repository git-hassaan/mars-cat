import React, { useState } from "react";
import {
    Box,
    Paper,
    Table,
    TableHead,
    TableRow,
    TableCell,
    TableBody,
    TextField,
    Button,
    FormControl,
    Select,
    MenuItem,
    IconButton,
} from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";
import { TabPanel } from 'src/material-ui';
import { Dialog, DialogTitle, DialogActions, DialogContent, DialogContentText } from '@material-ui/core';
import AddIcon from '@material-ui/icons/Add';
import SaveIcon from '@material-ui/icons/Save';
import DeleteIcon from '@material-ui/icons/Delete';

interface IProps {
    value: string
}

const QAReport = ({ value }: IProps) => {
    const classes = useStyles();

    const [isEdit, setEdit] = React.useState(false);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [disable, setDisable] = React.useState(true);
    const [openRow, setOpenRow] = React.useState(false);

    const [category, setCategory] = useState({
        Accuracy: false,
        Language: false,
        Instruction: false,
    });

    const [severity, setSeverity] = useState({
        Minor: false,
        Major: false,
        Critical: false,
    });

    const [rows, setRows]: any = useState([]);

    const handleInputChange = (e: any, index: any) => {
        setDisable(false);
        const { name, value }: any = e.target;
        const list: any = [...rows];
        list[index][name] = value;
        setCategory({
            ...category,
            Language: e.target.value === 'Language',
            Instruction: e.target.value === 'Instruction',
        });
        setSeverity({
            ...severity,
            Major: e.target.value === 'Major',
            Critical: e.target.value === 'Critical',
        });
        setRows(list);
    };

    const handleConfirm = () => {
        setShowConfirm(true);
    };

    const handleNo = () => {
        setShowConfirm(false);
    };

    const handleRemoveClick = (i: any) => {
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
        console.log(openRow, " :openRow saved : ", rows);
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
                                                className={`${classes.table} innerTable`}
                                                size="small"
                                                aria-label="a dense table"
                                            >
                                                <TableHead>
                                                    <TableRow>
                                                        <TableCell className={classes.cellStyles}>No</TableCell>
                                                        <TableCell className={classes.cellStyles}>Translation</TableCell>
                                                        <TableCell className={classes.cellStyles}>Suggested Revision</TableCell>
                                                        <TableCell className={classes.cellStyles}>Error Category</TableCell>
                                                        <TableCell className={classes.cellStyles}>Error Severity</TableCell>
                                                        <TableCell className={classes.cellStyles}>Actions</TableCell>
                                                    </TableRow>
                                                </TableHead>

                                                <TableBody>
                                                    {rows.map((row: any, i: any) => {
                                                        return (
                                                            <TableRow className="tableRow">
                                                                {isEdit ?
                                                                    (
                                                                        <>
                                                                            <TableCell className={classes.cellStyles}>
                                                                                <Box>{row.id}</Box>
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                <TextField
                                                                                    variant='outlined'
                                                                                    size="small"
                                                                                    style={{ width: '100%' }}
                                                                                    // 
                                                                                    value={row.firstname}
                                                                                    name="firstname"
                                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                                />
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                <TextField
                                                                                    variant='outlined'
                                                                                    size="small"
                                                                                    style={{ width: '100%' }}
                                                                                    //  
                                                                                    value={row.lastname}
                                                                                    name="lastname"
                                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                                />
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                <FormControl className={classes.qaSelect} variant="outlined">
                                                                                    <Select
                                                                                        name="category"
                                                                                        onChange={(e) => handleInputChange(e, i)}
                                                                                        value={row.category}
                                                                                        className='selectInput'
                                                                                    >
                                                                                        <MenuItem value="Accuracy" selected>Accuracy</MenuItem>
                                                                                        <MenuItem value="Language">Language</MenuItem>
                                                                                        <MenuItem value="Instruction">Instruction</MenuItem>

                                                                                    </Select>
                                                                                </FormControl>
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                <FormControl className={classes.qaSelect} variant="outlined">
                                                                                    <Select
                                                                                        name="severity"
                                                                                        onChange={(e) => handleInputChange(e, i)}
                                                                                        value={row.severity}
                                                                                        className='selectInput'
                                                                                    >
                                                                                        <MenuItem value="Minor">Minor</MenuItem>
                                                                                        <MenuItem value="Major">Major</MenuItem>
                                                                                        <MenuItem value="Critical">Critical</MenuItem>
                                                                                    </Select>
                                                                                </FormControl>
                                                                            </TableCell>

                                                                            <TableCell align="center" className={classes.cellStyles}>
                                                                                {isEdit ? (
                                                                                    <>
                                                                                        {rows.length !== 0 && (
                                                                                            <Box mr={1}>
                                                                                                {disable ? (
                                                                                                    <IconButton disabled size='medium' onClick={handleSave}>
                                                                                                        <SaveIcon fontSize="small" style={{ color: "#212121" }} />
                                                                                                    </IconButton>
                                                                                                ) : (
                                                                                                    <IconButton size='medium' onClick={handleSave}>
                                                                                                        <SaveIcon fontSize="small" style={{ color: "#212121" }} />
                                                                                                    </IconButton>
                                                                                                )}
                                                                                            </Box>
                                                                                        )}
                                                                                    </>
                                                                                ) : (
                                                                                    <IconButton size='medium' onClick={handleConfirm}>
                                                                                        <DeleteIcon fontSize="small" style={{ color: "#212121" }} />
                                                                                    </IconButton>
                                                                                )}
                                                                            </TableCell>
                                                                        </>
                                                                    ) :
                                                                    !isEdit ? (
                                                                        <>
                                                                            <TableCell className={classes.cellStyles}>
                                                                                <Box>{row.id}</Box>
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                <Box maxWidth={'440px'}>
                                                                                    {row.firstname}
                                                                                </Box>
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                <Box maxWidth={'440px'}>
                                                                                    {row.lastname}
                                                                                </Box>
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                {row.category}
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles}>
                                                                                {(row.severity === "Minor") ?
                                                                                    <Box className={classes.minorSeverity}>
                                                                                        {row.severity}
                                                                                    </Box>
                                                                                    :
                                                                                    (row.severity === "Major") ?
                                                                                        <Box className={classes.majorSeverity}>
                                                                                            {row.severity}
                                                                                        </Box>
                                                                                        :
                                                                                        (row.severity === "Critical") ?
                                                                                            <Box className={classes.criticalSeverity}>
                                                                                                {row.severity}
                                                                                            </Box>
                                                                                            : ''
                                                                                }
                                                                            </TableCell>

                                                                            <TableCell className={classes.cellStyles} component="th" scope="row">
                                                                                {isEdit ? (
                                                                                    <>
                                                                                        {rows.length !== 0 && (
                                                                                            <Box mr={1}>
                                                                                                {disable ? (
                                                                                                    <IconButton disabled size='medium' onClick={handleSave}>
                                                                                                        <SaveIcon fontSize="small" style={{ color: "#212121" }} />
                                                                                                    </IconButton>
                                                                                                ) : (
                                                                                                    <IconButton size='medium' onClick={handleSave}>
                                                                                                        <SaveIcon fontSize="small" style={{ color: "#212121" }} />
                                                                                                    </IconButton>
                                                                                                )}
                                                                                            </Box>
                                                                                        )}
                                                                                    </>
                                                                                ) : (
                                                                                    <IconButton size='medium' onClick={handleConfirm}>
                                                                                        <DeleteIcon fontSize="small" style={{ color: "#212121" }} />
                                                                                    </IconButton>
                                                                                )}
                                                                            </TableCell>
                                                                        </>
                                                                    ) : ''
                                                                }

                                                                {showConfirm && (
                                                                    <Box>
                                                                        <Dialog
                                                                            open={showConfirm}
                                                                            onClose={handleNo}
                                                                            aria-labelledby="alert-dialog-title"
                                                                            aria-describedby="alert-dialog-description"
                                                                            classes={{ paper: classes.paper }}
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

                                                <Box>
                                                    {isEdit ? (
                                                        <Box style={{ display: "flex", justifyContent: "space-between" }}>
                                                            <Box display="flex">
                                                                <IconButton onClick={handleAdd}>
                                                                    <AddIcon style={{ color: "#4b8ac7" }} fontSize={'medium'} />
                                                                </IconButton>
                                                            </Box>

                                                            <Box display="flex">

                                                            </Box>
                                                        </Box>
                                                    ) : (
                                                        <Box style={{ display: "flex", justifyContent: "space-between" }}>
                                                            <Box>
                                                                <IconButton onClick={handleAdd}>
                                                                    <AddIcon style={{ color: "#4b8ac7" }} fontSize={'medium'} />
                                                                </IconButton>

                                                            </Box>
                                                        </Box>
                                                    )}
                                                </Box>
                                            </Table>
                                        </Box>
                                    </TableBody>
                                </Table>
                            </Box>
                        </Box>
                    </Paper>
                </Box>
            </>
        </TabPanel>
    );
}

export default React.memo(QAReport);