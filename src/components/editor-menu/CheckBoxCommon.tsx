import React, { useState } from 'react';
import { Box, FormControlLabel, Checkbox, IconButton, Button, Modal, TextField, InputLabel, TextareaAutosize, Table, TableHead, TableBody, TableRow, Link } from '@material-ui/core';
import SettingsIcon from '@material-ui/icons/Settings';
import useStyles from './CheckBoxStyles';
import { TableCell, Dialog, DialogTitle, DialogActions, DialogContent, DialogContentText } from '@material-ui/core';

export default function CheckBoxCommon() {
    const classes = useStyles();
    const [checked, setChecked]: any = React.useState([]);
    const [isAllChecked, setIsAllChecked]: any = React.useState(0);

    const [spaceCheck, setSpaceCheck] = React.useState(false);
    const [variableCheck, setVariableCheck] = React.useState(false);
    const [forbiddenWordCheck, setForbiddenWordCheck] = React.useState(false);
    const [keyTermCheck, setKeyTermCheck] = React.useState(false);

    const [open, setOpen] = React.useState(false);

    const handleOpen = () => {
        setOpen(true);
        setSpaceCheck(false);
        setVariableCheck(false);
        setForbiddenWordCheck(false);
        setKeyTermCheck(false);
    };
    const handleClose = () => {
        setOpen(false);
    };

    const handleSpaceOpen = () => {
        setSpaceCheck(true);
        setOpen(true);
        setVariableCheck(false);
        setForbiddenWordCheck(false);
        setKeyTermCheck(false);
    }

    const handleVariableMismatch = () => {
        setVariableCheck(true);
        setOpen(true);
        setForbiddenWordCheck(false);
        setSpaceCheck(false);
        setKeyTermCheck(false);
    }

    const handleForbiddenWords = () => {
        setOpen(true);
        setForbiddenWordCheck(true);
        setSpaceCheck(false);
        setVariableCheck(false);
        setKeyTermCheck(false);
    }

    const handleKeyTermMismatch = () => {
        setOpen(true);
        setKeyTermCheck(true);
        setForbiddenWordCheck(false);
        setSpaceCheck(false);
        setVariableCheck(false);
    }

    // Punctuation Mismatch and Spaces Check Modal

    const [state, setState] = React.useState({
        checkedIncorrectPunct: false,
        checkedMultiplePunc: true,
        checkedExtraSpaces: true,
        checkedMissingSpace: true,
        checkedTrailingSpace: true,
        checkedBracket: true,
        checkedSourceToTarg: true,
        checkedMultipleSpaces: true,
        checkedZero: true,
    });

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setState({ ...state, [event.target.name]: event.target.checked });
    };

    // End of Punctuation Mismatch


    // Key-Term Mismatch Modal

    const [rows, setRows] = useState([
        { id: 1, firstname: "", lastname: "", action: "" },
    ]);

    const [openRow, setOpenRow] = React.useState(false);
    const [isEdit, setEdit] = React.useState(false);
    const [disable, setDisable] = React.useState(true);
    const [showConfirm, setShowConfirm] = React.useState(false);
    const [clearAll, setClearAll] = React.useState(false);

    const handleNo = () => {
        setShowConfirm(false);
    };

    const handleRemoveClick = (i: any) => {
        const list = [...rows];
        list.splice(i, 1);
        setRows(list);
        setShowConfirm(false);
    };

    const handleClearAll = () => {
        let i: any;
        const list = [...rows];
        list.splice(i);
        setRows(list);
        setShowConfirm(false);
    }

    const handleConfirm = () => {
        setShowConfirm(true);
        setClearAll(false);
    };

    const handleConfirmAll = () => {
        setShowConfirm(true);
        setClearAll(true);
    };

    const handleInputChange = (e: any, index: any) => {
        setDisable(false);
        const { name, value }: any = e.target;
        const list: any = [...rows];
        list[index][name] = value;
        setRows(list);
    };

    const handleSave = () => {
        setEdit(!isEdit);
        setRows(rows);
        console.log(openRow, " :openRow saved : ", rows);
        setDisable(true);
        setOpenRow(true);
    };

    // const handleEdit = (i:any) => {
    //     // If edit mode is true setEdit will 
    //     // set it to false and vice versa
    //     setEdit(!isEdit);
    // };

    const handleAdd = () => {
        setRows([
            ...rows,
            {
                id: rows.length + 1, firstname: "",
                lastname: "", action: ""
            },
        ]);
        setEdit(true);
        setClearAll(false);
        setShowConfirm(false);
    };

    // End of Key-Term Modal


    const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        if (event.target.checked) {
            setChecked([
                'punctuationMismatch', 'tagMismatch', 'urlMismatch', 'caseMismatch', 'upperCase', 'alphanumeric', 'numeric', 'variable', 'keyTerm', 'spacesCheck', 'repeatedWords', 'forbiddenWords', 'notConfirmed', 'fuzzyMatch'
            ]);
            setIsAllChecked(1);
        } else {
            setChecked([]);
            setIsAllChecked(0);
        }
    };

    const punctuationMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {

        let index = checked.findIndex((item: any) => item === 'punctuationMismatch');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'punctuationMismatch']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'punctuationMismatch';
                }),
            );
        }
    };

    const tagMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'tagMismatch');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'tagMismatch']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'tagMismatch';
                }),
            );
        }
    };

    const urlMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'urlMismatch');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'urlMismatch']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'urlMismatch';
                }),
            );
        }
    };

    const caseMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'caseMismatch');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'caseMismatch']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'caseMismatch';
                }),
            );
        }
    };

    const upperCase = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'upperCase');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'upperCase']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'upperCase';
                }),
            );
        }
    };

    const alphanumeric = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'alphanumeric');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'alphanumeric']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'alphanumeric';
                }),
            );
        }
    };

    const numeric = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'numeric');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'numeric']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'numeric';
                }),
            );
        }
    };

    const variable = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'variable');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'variable']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'variable';
                }),
            );
        }
    };

    const keyTerm = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'keyTerm');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'keyTerm']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'keyTerm';
                }),
            );
        }
    };

    const spacesCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'spacesCheck');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'spacesCheck']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'spacesCheck';
                }),
            );
        }
    };

    const repeatedWords = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'repeatedWords');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'repeatedWords']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'repeatedWords';
                }),
            );
        }
    };

    const forbiddenWords = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'forbiddenWords');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'forbiddenWords']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'forbiddenWords';
                }),
            );
        }
    };

    const notConfirmed = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'notConfirmed');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'notConfirmed']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'notConfirmed';
                }),
            );
        }
    };

    const fuzzyMatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item: any) => item === 'fuzzyMatch');

        if (event.target.checked && index < 0) {
            setChecked([...checked, 'fuzzyMatch']);
        } else {
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== 'fuzzyMatch';
                }),
            );
        }
    };

    const common = (
        <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Punctuation Mismatch</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'punctuationMismatch') >= 0 ? true : false} onChange={punctuationMismatch} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleOpen}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Tag Mismatch</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'tagMismatch') >= 0 ? true : false} onChange={tagMismatch} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>URL Mismatch</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'urlMismatch') >= 0 ? true : false} onChange={urlMismatch} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Camel Case Mismatch</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'caseMismatch') >= 0 ? true : false} onChange={caseMismatch} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>All Uppercase Mismatch</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'upperCase') >= 0 ? true : false} onChange={upperCase} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Alphanumeric Mismatch</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'alphanumeric') >= 0 ? true : false} onChange={alphanumeric} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Numeric Mismatch</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'numeric') >= 0 ? true : false} onChange={numeric} />}
            />
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Variable/Placeholder Mismatch</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'variable') >= 0 ? true : false} onChange={variable} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleVariableMismatch}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Key Term Mismatch</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'keyTerm') >= 0 ? true : false} onChange={keyTerm} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleKeyTermMismatch}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Spaces Check</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'spacesCheck') >= 0 ? true : false} onChange={spacesCheck} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleSpaceOpen}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Repeated Words</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'repeatedWords') >= 0 ? true : false} onChange={repeatedWords} />}
            />
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Forbidden Words</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'forbiddenWords') >= 0 ? true : false} onChange={forbiddenWords} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleForbiddenWords}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Translation not Confirmed</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'notConfirmed') >= 0 ? true : false} onChange={notConfirmed} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Unedited Fuzzy Match</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item: any) => item === 'fuzzyMatch') >= 0 ? true : false} onChange={fuzzyMatch} />}
            />
        </Box>
    );

    return (
        <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
            <Box>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}><b>Common</b></span>}
                    control={
                        <Checkbox
                            checked={checked.length === 14 ? true : false}
                            indeterminate={checked.length !== 14 && isAllChecked ? true : false}
                            onChange={handleChangeAll}
                            className={classes.checkboxColor}
                        />
                    }
                />
                {common}
            </Box>

            <Modal
                hideBackdrop={false}
                open={open}
                onClose={handleClose}
                aria-labelledby="child-modal-title"
                aria-describedby="child-modal-description"
                className="MuiModal-root"
            >
                <Box className={classes.modalStyles}>
                    {!spaceCheck && !variableCheck && !forbiddenWordCheck && !keyTermCheck ?
                        <Box className={classes.childTitle} id="child-modal-title">
                            Punctuation Options
                        </Box> :
                        spaceCheck ?
                            <Box className={classes.childTitle} id="child-modal-title">
                                Space Options
                            </Box> :
                            variableCheck ?
                                <Box className={classes.childTitle} id="child-modal-title">
                                    Variable Options
                                </Box> :
                                forbiddenWordCheck ?
                                    <Box className={classes.childTitle} id="child-modal-title">
                                        Forbidden words Options
                                    </Box> :
                                    keyTermCheck ?
                                        <Box className={classes.childTitle} id="child-modal-title">
                                            Glossary Options
                                        </Box> : ''
                    }

                    {!spaceCheck && !variableCheck && !forbiddenWordCheck && !keyTermCheck ?
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedIncorrectPunct}
                                            onChange={handleChange}
                                            name="checkedIncorrectPunct"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check incorrect punctuation</span>}
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedMultiplePunc}
                                            onChange={handleChange}
                                            name="checkedMultiplePunc"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check multiple punctuation</span>}
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedExtraSpaces}
                                            onChange={handleChange}
                                            name="checkedExtraSpaces"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check extra spaces before punctuation (, . ! ? ; :)</span>}
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedMissingSpace}
                                            onChange={handleChange}
                                            name="checkedMissingSpace"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check missing space after punctuation (, . ! ? ; :)</span>}
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedTrailingSpace}
                                            onChange={handleChange}
                                            name="checkedTrailingSpace"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check trailing space</span>}
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedBracket}
                                            onChange={handleChange}
                                            name="checkedBracket"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check bracket mismatch</span>}
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={state.checkedSourceToTarg}
                                            onChange={handleChange}
                                            name="checkedSourceToTarg"
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={<span className={classes.checkboxLabel}>Check punctuation mismatch (Source {'->'} Target)</span>}
                                />
                            </Box>
                        </Box> :
                        spaceCheck ?
                            <Box className={classes.modalBody}>
                                <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={state.checkedMultipleSpaces}
                                                onChange={handleChange}
                                                name="checkedMultipleSpaces"
                                                className={classes.checkboxColor}
                                            />
                                        }
                                        label={<span className={classes.checkboxLabel}>Check multiple spaces</span>}
                                    />

                                    <FormControlLabel
                                        control={
                                            <Checkbox
                                                checked={state.checkedZero}
                                                onChange={handleChange}
                                                name="checkedZero"
                                                className={classes.checkboxColor}
                                            />
                                        }
                                        label={<span className={classes.checkboxLabel}>Check zero width spaces (Non-printing characters)</span>}
                                    />

                                </Box>
                            </Box> :
                            variableCheck ?
                                <Box className={classes.modalBody}>
                                    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                        <Box mb={0.5}>
                                            <InputLabel shrink>
                                                <b>Variable Regex</b>
                                            </InputLabel>
                                        </Box>
                                        <TextField
                                            variant="outlined"
                                            size="small"
                                            defaultValue='\{\d+}'
                                        />
                                        <Box mt={1}><li><b>\{`{\\d+}`}</b> match example: {'{0}'}, {'{1}'}, {'{2}'} ...</li></Box>
                                    </Box>
                                </Box> :
                                forbiddenWordCheck ?
                                    <Box className={classes.modalBody}>
                                        <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                            <TextareaAutosize
                                                minRows={10}
                                                maxRows={10}
                                                className={classes.textArea}
                                            />
                                        </Box>
                                    </Box> :
                                    keyTermCheck ?
                                        <Box className={classes.modalBody}>
                                            <Box sx={{ display: 'flex', flexDirection: 'column' }}>
                                                <Box style={{ maxHeight: '370px', overflow: 'auto' }}>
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
                                                                            <TableCell>Term</TableCell>
                                                                            <TableCell>Translation</TableCell>
                                                                            <TableCell>Action</TableCell>
                                                                        </TableRow>
                                                                    </TableHead>

                                                                    <TableBody>
                                                                        {rows.map((row, i) => {
                                                                            return (
                                                                                <TableRow>
                                                                                    {isEdit ? (
                                                                                        <>
                                                                                            <TableCell className={classes.cellStyles}>
                                                                                                <TextField
                                                                                                    variant='outlined'
                                                                                                    size="small"
                                                                                                    // 
                                                                                                    style={{ width: '100%' }}
                                                                                                    value={row.firstname}
                                                                                                    name="firstname"
                                                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                                                />
                                                                                            </TableCell>

                                                                                            <TableCell className={classes.cellStyles}>
                                                                                                <TextField
                                                                                                    variant='outlined'
                                                                                                    size="small"
                                                                                                    // 
                                                                                                    style={{ width: '100%' }}
                                                                                                    value={row.lastname}
                                                                                                    name="lastname"
                                                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                                                />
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
                                                                                            </TableCell>
                                                                                        </>
                                                                                    ) : (
                                                                                        <>
                                                                                            <TableCell className={classes.cellStyles}>
                                                                                                <TextField
                                                                                                    variant='outlined'
                                                                                                    size="small"
                                                                                                    //  
                                                                                                    style={{ width: '100%' }}
                                                                                                    value={row.firstname}
                                                                                                    name="firstname"
                                                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                                                />
                                                                                            </TableCell>

                                                                                            <TableCell className={classes.cellStyles}>
                                                                                                <TextField
                                                                                                    variant='outlined'
                                                                                                    size="small"
                                                                                                    // 
                                                                                                    style={{ width: '100%' }}
                                                                                                    value={row.lastname}
                                                                                                    name="lastname"
                                                                                                    onChange={(e) => handleInputChange(e, i)}
                                                                                                />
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
                                                                                                classes={{ paper: classes.paper }}
                                                                                            >
                                                                                                <DialogTitle className={classes.dialogTitle} id="alert-dialog-title">
                                                                                                    {"Confirm Delete"}
                                                                                                </DialogTitle>

                                                                                                {!clearAll ? (
                                                                                                    <>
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
                                                                                                    </>) :
                                                                                                    clearAll ?
                                                                                                        (
                                                                                                            <>
                                                                                                                <DialogContent className={classes.dialogContent}>
                                                                                                                    <DialogContentText id="alert-dialog-description">
                                                                                                                        Are you sure to delete all rows?
                                                                                                                    </DialogContentText>
                                                                                                                </DialogContent>

                                                                                                                <DialogActions className={classes.dialogActions}>
                                                                                                                    <Button
                                                                                                                        onClick={() => handleClearAll()}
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
                                                                                                            </>
                                                                                                        ) : ''}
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
                                                </Box>

                                                <Box mt={2.5}>
                                                    <Box>
                                                        {isEdit ? (
                                                            <Box style={{ display: "flex", justifyContent: "space-between" }}>
                                                                <Box display="flex">
                                                                    <Button variant="contained" color='primary' onClick={handleAdd}>
                                                                        Add Term
                                                                    </Button>
                                                                    <Box ml={1}>
                                                                        <Button variant="contained" onClick={handleConfirmAll}>
                                                                            Clear All
                                                                        </Button>
                                                                    </Box>

                                                                </Box>

                                                                <Box display="flex">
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

                                                                    <Button
                                                                        variant="contained"
                                                                        component="label"
                                                                    >
                                                                        Import CSV/Excel
                                                                        <input
                                                                            type="file"
                                                                            accept=".csv, .xlsx"
                                                                            hidden
                                                                        />
                                                                    </Button>
                                                                </Box>
                                                            </Box>
                                                        ) : (
                                                            <Box style={{ display: "flex", justifyContent: "space-between" }}>
                                                                <Box>
                                                                    <Button variant="contained" color='primary' onClick={handleAdd}>
                                                                        Add Term
                                                                    </Button>
                                                                    {/* <Button variant='contained' onClick={handleEdit}>
                                                    Edit
                                                </Button> */}
                                                                </Box>

                                                                <Box>
                                                                    <Button
                                                                        variant="contained"
                                                                        component="label"
                                                                    >
                                                                        Import CSV/Excel
                                                                        <input
                                                                            type="file"
                                                                            hidden
                                                                        />
                                                                    </Button>
                                                                </Box>
                                                            </Box>
                                                        )}
                                                    </Box>
                                                </Box>
                                            </Box>
                                        </Box> : ''
                    }

                    <Box className={classes.childFooter}>
                        <Button variant="contained" color="primary" onClick={handleClose}>Close</Button>
                    </Box>
                </Box>
            </Modal>
        </Box>
    )
}