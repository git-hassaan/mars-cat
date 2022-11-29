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
import { TabPanel } from "src/material-ui";
import {
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent,
    DialogContentText,
} from "@material-ui/core";
import AddIcon from "@material-ui/icons/Add";
import SaveIcon from "@material-ui/icons/Save";
import DeleteIcon from "@material-ui/icons/Delete";
import { IAppState } from "src/interfaces";
import { useTranslation } from "react-i18next";

interface IProps {
    value: string;
    appState: IAppState;
    appDispatch: Function;
}

const QAReport = ({ value, appState }: IProps) => {
    const classes = useStyles();
    //   const [isEdit, setEdit] = React.useState(false);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [disable, setDisable] = React.useState(true);
    const [openRow, setOpenRow] = React.useState(false);
    const { t } = useTranslation()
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
        // setDisable(false);
        const { name, value }: any = e.target;
        const list: any = [...rows];
        list[index][name] = value;
        setCategory({
            ...category,
            Language: e.target.value === "Language",
            Instruction: e.target.value === "Instruction",
        });
        setSeverity({
            ...severity,
            Major: e.target.value === "Major",
            Critical: e.target.value === "Critical",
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
        let target = appState.selected;
        let targetText = appState.data.find(
            (item: any) => item.id === target
        )?.target;

        // rows.forEach((row:any)=>if(row.id === ))
        if (
            !rows.some(
                (row: any) =>
                    row.id ===
                    appState?.data?.find((item: any) => item.id === target)?.segmentCount
            )
        )
            setRows([
                ...rows,
                {
                    id: appState.data.find((item: any) => item.id === target)
                        ?.segmentCount,
                    translation: targetText,
                    revision: targetText,
                    category: "Accuracy",
                    severity: "Minor",
                    isSaved: false,
                },
            ]);
        // setEdit(true);
        setShowConfirm(false);
    };

    const handleSave = (index: any) => {
        // setEdit(!isEdit);
        const list = [...rows];
        list[index].isSaved = true;
        setRows(list);
        // setDisable(true);
        // setOpenRow(true);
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
                                                className={`${classes.table} innerTable`}
                                                size="small"
                                                aria-label="a dense table"
                                            >
                                                <TableHead>
                                                    <TableRow>
                                                        <TableCell className={classes.cellStyles}>
                                                            {t('qa.no')}
                                                        </TableCell>
                                                        <TableCell className={classes.cellStyles}>
                                                            {t('common.translation')}
                                                        </TableCell>
                                                        <TableCell className={classes.cellStyles}>
                                                            {t('qa.suggestedRevision')}
                                                        </TableCell>
                                                        <TableCell className={classes.cellStyles}>
                                                            {t('qa.errorCategory')}
                                                        </TableCell>
                                                        <TableCell className={classes.cellStyles}>
                                                            {t('qa.errorSeverity')}
                                                        </TableCell>
                                                        <TableCell className={classes.cellStyles}>
                                                            {t('qa.actions')}
                                                        </TableCell>
                                                    </TableRow>
                                                </TableHead>

                                                <TableBody>
                                                    {rows.map((row: any, i: any) => {
                                                        return (
                                                            <TableRow className="tableRow">
                                                                <>
                                                                    <TableCell className={classes.cellStyles}>
                                                                        <Box>{row.id}</Box>
                                                                    </TableCell>
                                                                    {/* Translation */}
                                                                    <TableCell className={classes.cellStyles}>
                                                                        {row.isSaved === false ? (
                                                                            <TextField
                                                                                variant="outlined"
                                                                                size="small"
                                                                                style={{ width: "100%" }}
                                                                                value={row.translation}
                                                                                name="translation"
                                                                                onChange={(e) =>
                                                                                    handleInputChange(e, i)
                                                                                }
                                                                            />
                                                                        ) : (
                                                                            <Box maxWidth={"440px"}>
                                                                                {row.translation}
                                                                            </Box>
                                                                        )}
                                                                    </TableCell>
                                                                    {/* Rivision */}
                                                                    <TableCell className={classes.cellStyles}>
                                                                        {row.isSaved === false ? (
                                                                            <TextField
                                                                                variant="outlined"
                                                                                size="small"
                                                                                style={{ width: "100%" }}
                                                                                //
                                                                                value={row.revision}
                                                                                name="revision"
                                                                                onChange={(e) =>
                                                                                    handleInputChange(e, i)
                                                                                }
                                                                            />
                                                                        ) : (
                                                                            <Box maxWidth={"440px"}>
                                                                                {row.revision}
                                                                            </Box>
                                                                        )}
                                                                    </TableCell>

                                                                    {/* Category */}
                                                                    <TableCell className={classes.cellStyles}>
                                                                        {row.isSaved === false ? (
                                                                            <FormControl
                                                                                className={classes.qaSelect}
                                                                                variant="outlined"
                                                                            >
                                                                                <Select
                                                                                    name="category"
                                                                                    onChange={(e) =>
                                                                                        handleInputChange(e, i)
                                                                                    }
                                                                                    value={row.category}
                                                                                    className="selectInput"
                                                                                >
                                                                                    <MenuItem value="Accuracy" selected>
                                                                                        {t('qa.accuracy')}
                                                                                    </MenuItem>
                                                                                    <MenuItem value="Language">
                                                                                        {t('qa.language')}
                                                                                    </MenuItem>
                                                                                    <MenuItem value="Instruction">
                                                                                        {t('qa.instruction')}
                                                                                    </MenuItem>
                                                                                </Select>
                                                                            </FormControl>
                                                                        ) : (
                                                                            row.category
                                                                        )}
                                                                    </TableCell>

                                                                    {/* Error severity*/}
                                                                    <TableCell className={classes.cellStyles}>
                                                                        {row.isSaved === false ? (
                                                                            <FormControl
                                                                                className={classes.qaSelect}
                                                                                variant="outlined"
                                                                            >
                                                                                <Select
                                                                                    name="severity"
                                                                                    onChange={(e) =>
                                                                                        handleInputChange(e, i)
                                                                                    }
                                                                                    value={row.severity}
                                                                                    className="selectInput"
                                                                                >
                                                                                    <MenuItem value="Minor">
                                                                                        {t('qa.minor')}
                                                                                    </MenuItem>
                                                                                    <MenuItem value="Major">
                                                                                        {t('qa.major')}
                                                                                    </MenuItem>
                                                                                    <MenuItem value="Critical">
                                                                                        {t('qa.critical')}
                                                                                    </MenuItem>
                                                                                </Select>
                                                                            </FormControl>
                                                                        ) : row.severity === "Minor" ? (
                                                                            <Box className={classes.minorSeverity}>
                                                                                {row.severity}
                                                                            </Box>
                                                                        ) : row.severity === "Major" ? (
                                                                            <Box className={classes.majorSeverity}>
                                                                                {row.severity}
                                                                            </Box>
                                                                        ) : row.severity === "Critical" ? (
                                                                            <Box className={classes.criticalSeverity}>
                                                                                {row.severity}
                                                                            </Box>
                                                                        ) : (
                                                                            ""
                                                                        )}
                                                                    </TableCell>

                                                                    {/* Icon save or delete */}
                                                                    <TableCell
                                                                        align="center"
                                                                        className={classes.cellStyles}
                                                                    >
                                                                        {row.isSaved === false ? (
                                                                            <Box mr={1}>
                                                                                <IconButton
                                                                                    size="medium"
                                                                                    onClick={() => handleSave(i)}
                                                                                >
                                                                                    <SaveIcon
                                                                                        fontSize="small"
                                                                                        style={{ color: "#212121" }}
                                                                                    />
                                                                                </IconButton>
                                                                            </Box>
                                                                        ) : (
                                                                            // delete icon
                                                                            <IconButton
                                                                                size="medium"
                                                                                onClick={handleConfirm}
                                                                            >
                                                                                <DeleteIcon
                                                                                    fontSize="small"
                                                                                    style={{ color: "#212121" }}
                                                                                />
                                                                            </IconButton>
                                                                        )}
                                                                    </TableCell>
                                                                </>

                                                                {showConfirm && (
                                                                    <Box>
                                                                        <Dialog
                                                                            open={showConfirm}
                                                                            onClose={handleNo}
                                                                            aria-labelledby="alert-dialog-title"
                                                                            aria-describedby="alert-dialog-description"
                                                                            classes={{ paper: classes.paper }}
                                                                        >
                                                                            <DialogTitle
                                                                                className={classes.dialogTitle}
                                                                                id="alert-dialog-title"
                                                                            >
                                                                                {t('qa.confirmDelete')}
                                                                            </DialogTitle>

                                                                            <DialogContent
                                                                                className={classes.dialogContent}
                                                                            >
                                                                                <DialogContentText id="alert-dialog-description">
                                                                                    {t('verify.areYouSure')}
                                                                                </DialogContentText>
                                                                            </DialogContent>

                                                                            <DialogActions
                                                                                className={classes.dialogActions}
                                                                            >
                                                                                <Button
                                                                                    onClick={() => handleRemoveClick(i)}
                                                                                    color="primary"
                                                                                    variant="contained"
                                                                                    autoFocus
                                                                                >
                                                                                    {t('verify.yes')}
                                                                                </Button>
                                                                                <Button onClick={handleNo} autoFocus>
                                                                                    {t('qa.no')}
                                                                                </Button>
                                                                            </DialogActions>
                                                                        </Dialog>
                                                                    </Box>
                                                                )}
                                                            </TableRow>
                                                        );
                                                    })}
                                                </TableBody>

                                                <Box
                                                    style={{
                                                        display: "flex",
                                                        justifyContent: "space-between",
                                                    }}
                                                >
                                                    <Box display="flex">
                                                        <IconButton onClick={handleAdd}>
                                                            <AddIcon
                                                                style={{ color: "#4b8ac7" }}
                                                                fontSize={"medium"}
                                                            />
                                                        </IconButton>
                                                    </Box>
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
};

export default React.memo(QAReport);


