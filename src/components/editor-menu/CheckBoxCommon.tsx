import React, { useState, useEffect } from "react";
import {
    Box,
    FormControlLabel,
    Checkbox,
    IconButton,
    Button,
    Modal,
    TextField,
    InputLabel,
    TextareaAutosize,
    Table,
    TableHead,
    TableBody,
    TableRow,
    Link,
    Typography,
} from "@material-ui/core";
import SettingsIcon from "@material-ui/icons/Settings";
import useStyles from "./CheckBoxStyles";
import { IState } from "./ActionReducer";
import {
    TableCell,
    Dialog,
    DialogTitle,
    DialogActions,
    DialogContent,
    DialogContentText,
} from "@material-ui/core";
import { useTranslation } from "react-i18next";
interface IProps {
    actionState: IState;
}
export default function CheckBoxCommon({ actionState }: IProps) {
    const classes = useStyles();
    const [checked, setChecked]: any = useState([]);
    const [punctuationChild, setPunctuationChild]: any = useState([]);
    const [spacesChild, setSpacesChild]: any = useState([]);
    const [forbidden, setForbidden]: any = useState([]);
    const [variable, setVariable]: any = useState([]);
    const [keyTermChild, setKeyTermChild]: any = useState([
        { term: "", translation: "" },
    ]);
    const [isAllChecked, setIsAllChecked]: any = useState(0);
    // setExpnad Identifies which settings option to open
    const [expand, setExpand] = useState("");
    const [open, setOpen] = useState(false);
    const [openRow, setOpenRow] = useState(false);
    const [isEdit, setEdit] = useState(false);
    const [disable, setDisable] = useState(true);
    const [showConfirm, setShowConfirm] = useState(false);
    const [clearAll, setClearAll] = useState(false);

    const [rows, setRows] = useState([]);
    useEffect(() => {
        let temp: any = [];
        let punctuation: any = [];
        let space: any = [];
        let keyTerm = keyTermChild;
        let forbid = "";
        let vMissmatch = "";
        let commonArray: any = actionState.common;
        const commonFound: any = localStorage.getItem("common");
        if (commonFound) {
            let common: any = JSON.parse(commonFound);
            commonArray = common;
            actionState.common = commonArray;
        } else localStorage.setItem("common", JSON.stringify(actionState.common));

        commonArray.forEach((parent: any) => {
            if (parent.check === true) {
                temp.push(parent.name);
                if (parent.name === "forbidden_words") forbid = parent.value;
                else if (parent.name === "variable_missmatch")
                    vMissmatch = parent.value;
                else if (parent.name === "punctuation_mismatch") {
                    parent.expand.forEach((child: any) => {
                        if (child.check === true) {
                            punctuation.push(child.name);
                        }
                    });
                } else if (parent.name === "spaces_check") {
                    parent.expand.forEach((child: any) => {
                        if (child.check === true) {
                            space.push(child.name);
                        }
                    });
                } else if (parent.name === "keyterm_missmatch") {
                    let i = 0;
                    parent.expand.forEach((child: any) => {
                        keyTerm[i].term = child.term;
                        keyTerm[i].translation = child.translation;
                        i++;
                    });
                }
            }
        });
        setChecked(temp);
        setPunctuationChild(punctuation);
        setSpacesChild(space);
        setForbidden(forbid);
        setKeyTermChild(keyTerm);
        setVariable(vMissmatch);
    }, []);
    useEffect(() => {
        let check: any = localStorage.getItem("common");
        if (check)
            localStorage.setItem("common", JSON.stringify(actionState.common));
        if (checked.length < 1) setIsAllChecked(0);
        else setIsAllChecked(1);
    }, [checked, punctuationChild, variable, forbidden]);
    const handleNo = () => {
        setShowConfirm(false);
    };
    const handleChild = (
        event: React.ChangeEvent<HTMLInputElement>,
        name: any
    ) => {
        if (event.target.checked) {
            actionState.common.forEach((parent: any) => {
                if (parent.expand)
                    parent.expand.forEach((child: any) => {
                        if (child.name === name) {
                            if (parent.check === false) {
                                parent.check = true;
                                setChecked([...checked, parent.name]);
                            }
                            child.check = true;
                            if (parent.name === "spaces_check")
                                setSpacesChild([...spacesChild, child.name]);
                            else setPunctuationChild([...punctuationChild, child.name]);
                        }
                    });
            });
        } else {
            actionState.common.forEach((parent: any) => {
                if (parent.expand)
                    parent.expand.forEach((child: any) => {
                        if (child.name === name) {
                            child.check = false;
                            if (parent.name === "spaces_check") {
                                setSpacesChild(
                                    spacesChild.filter((item: any) => item !== name)
                                );
                            } else
                                setPunctuationChild(
                                    punctuationChild.filter((item: any) => item !== name)
                                );
                        }
                    });
            });
        }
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
    };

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
        setDisable(true);
        setOpenRow(true);
    };

    const handleAdd = () => {
        setRows((prevRows): any => [
            ...prevRows,
            { id: prevRows.length + 1, firstname: "", lastname: "", action: "" }
        ]);
        setEdit(true);
        setClearAll(false);
        setShowConfirm(false);
    };
    const handleOpen = (name: any) => {
        setExpand(name);
        setOpen(true);
    };
    const handleClose = () => {
        setOpen(false);
    };
    const handleVariable = (event: any) => {
        actionState.common[7].value = event.target.value;
        setVariable(event.target.value);
    };
    const handleForbidden = (event: any) => {
        actionState.common[11].value = event.target.value;
        setForbidden(event.target.value);
    };
    const handleChangeAll = (event: any) => {
        let temp = checked;
        let punctuation = punctuationChild;
        let space = spacesChild;
        let keyTerm = keyTermChild;
        let forbid: any;
        let vMissmatch: any;
        if (event.target.checked) {
            actionState.common.forEach((parent: any) => {
                parent.check = true;
                temp.push(parent.name);
                if (parent.name === "forbidden_words") forbid = parent.value;
                if (parent.name === "variable_missmatch") vMissmatch = parent.value;

                if (parent.name === "punctuation_mismatch") {
                    parent.expand.forEach((child: any) => {
                        child.check = true;
                        punctuation.push(child.name);
                    });
                } else if (parent.name === "spaces_check") {
                    parent.expand.forEach((child: any) => {
                        child.check = true;
                        space.push(child.name);
                    });
                } else if (parent.name === "keyterm_missmatch") {
                    let i = 0;
                    parent.expand.forEach((child: any) => {
                        keyTerm[i].term = child.term;
                        keyTerm[i].translation = child.translation;
                        i++;
                    });
                }
            });
            setChecked(temp);
            setPunctuationChild(punctuation);
            setSpacesChild(space);
            setForbidden(forbid);
            setKeyTermChild(keyTerm);
            setVariable(vMissmatch);
            setIsAllChecked(1);
            console.log("Check");
        } else {
            console.log("Uncheck");
            actionState.common.forEach((parent: any) => {
                parent.check = false;
                if (parent.expand) {
                    parent.expand.forEach((child: any) => (child.check = false));
                }
            });
            setChecked([]);
            setPunctuationChild([]);
            setSpacesChild([]);
            setForbidden(forbid);
            setKeyTermChild(keyTerm);
            setVariable(vMissmatch);
            setIsAllChecked(0);
        }
    };
    const handleCheck = (event: any, name: any) => {
        let punctuation = punctuationChild;
        let space = spacesChild;
        let keyTerm = keyTermChild;
        let forbid: any;
        let vMissmatch: any;
        if (event.target.checked) {
            actionState.common.forEach((parent: any) => {
                if (parent.name === name) {
                    parent.check = true;
                    if (parent.name === "forbidden_words") forbid = parent.value;
                    else if (parent.name === "variable_missmatch")
                        vMissmatch = parent.value;
                    else if (parent.name === "punctuation_mismatch") {
                        parent.expand.forEach((child: any) => {
                            child.check = true;
                            punctuation.push(child.name);
                        });
                    } else if (parent.name === "spaces_check") {
                        parent.expand.forEach((child: any) => {
                            child.check = true;
                            space.push(child.name);
                        });
                    } else if (parent.name === "keyterm_missmatch") {
                        let i = 0;
                        parent.expand.forEach((child: any) => {
                            keyTerm[i].term = child.term;
                            keyTerm[i].translation = child.translation;
                            i++;
                        });
                    }
                }
            });
            setChecked([...checked, name]);
            setPunctuationChild(punctuation);
            setSpacesChild(space);
            setForbidden(forbid);
            setVariable(vMissmatch);
            setIsAllChecked(1);
            setKeyTermChild(keyTerm);
        } else {
            actionState.common.forEach((parent: any) => {
                if (parent.name === name) {
                    parent.check = false;
                    if (name === "punctuation_mismatch") {
                        parent.check = false;
                        parent.expand.forEach((child: any) => {
                            child.check = false;
                        });
                        setPunctuationChild([]);
                    } else if (name === "spaces_check") {
                        parent.check = false;
                        parent.expand.forEach((child: any) => {
                            child.check = false;
                        });
                        setSpacesChild([]);
                    }
                }
            });
            setChecked(checked.filter((checkedItem: any) => checkedItem !== name));
        }
    };
    const { t } = useTranslation()
    const common = (
        <Box sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
            <Box display={"flex"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            {t('verify.punctuationMis')}
                        </span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("punctuation_mismatch") ? true : false}
                            onChange={(e) => handleCheck(e, "punctuation_mismatch")}
                        />
                    }
                />
                <IconButton
                    className={classes.iconStyles}
                    onClick={() => handleOpen("PO")}
                >
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>{t('verify.tagMis')}</span>}
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("tag_mismatch") ? true : false}
                        onChange={(e: any) => handleCheck(e, "tag_mismatch")}
                    />
                }
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>{t('verify.urlMis')}</span>}
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("url_missmatch") ? true : false}
                        onChange={(e: any) => handleCheck(e, "url_missmatch")}
                    />
                }
            />
            <FormControlLabel
                label={
                    <span className={classes.checkboxLabel}>{t('verify.camelCaseMis')}</span>
                }
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("camel_missmatch") ? true : false}
                        onChange={(e: any) => handleCheck(e, "camel_missmatch")}
                    />
                }
            />
            <FormControlLabel
                label={
                    <span className={classes.checkboxLabel}>{t('verify.allUppercase')}</span>
                }
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("uppercase_missmatch") ? true : false}
                        onChange={(e: any) => handleCheck(e, "uppercase_missmatch")}
                    />
                }
            />
            <FormControlLabel
                label={
                    <span className={classes.checkboxLabel}>{t('verify.alphanumericMis')}</span>
                }
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("alphanumeric_missmatch") ? true : false}
                        onChange={(e: any) => handleCheck(e, "alphanumeric_missmatch")}
                    />
                }
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>{t('verify.numericMis')}</span>}
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("numeric_missmatch") ? true : false}
                        onChange={(e: any) => handleCheck(e, "numeric_missmatch")}
                    />
                }
            />
            <Box display={"flex"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            {t('verify.variableMis')}
                        </span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("variable_missmatch") ? true : false}
                            onChange={(e: any) => handleCheck(e, "variable_missmatch")}
                        />
                    }
                />
                <IconButton
                    className={classes.iconStyles}
                    onClick={() => handleOpen("VO")}
                >
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={"flex"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>{t('verify.keytermMis')}</span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("keyterm_missmatch") ? true : false}
                            onChange={(e: any) => handleCheck(e, "keyterm_missmatch")}
                        />
                    }
                />
                <IconButton
                    className={classes.iconStyles}
                    onClick={() => handleOpen("GO")}
                >
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={"flex"}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>{t('verify.spacesCheck')}</span>}
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("spaces_check") ? true : false}
                            onChange={(e: any) => handleCheck(e, "spaces_check")}
                        />
                    }
                />
                <IconButton
                    className={classes.iconStyles}
                    onClick={() => handleOpen("SO")}
                >
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>{t('verify.repeatedWords')}</span>}
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("repeated_words") ? true : false}
                        onChange={(e: any) => handleCheck(e, "repeated_words")}
                    />
                }
            />
            <Box display={"flex"}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>{t('verify.forbiddenWords')}</span>}
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("forbidden_words") ? true : false}
                            onChange={(e: any) => handleCheck(e, "forbidden_words")}
                        />
                    }
                />
                <IconButton
                    className={classes.iconStyles}
                    onClick={() => handleOpen("FO")}
                >
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={
                    <span className={classes.checkboxLabel}>
                        {t('verify.translationNotConf')}
                    </span>
                }
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("not_confirmed") ? true : false}
                        onChange={(e: any) => handleCheck(e, "not_confirmed")}
                    />
                }
            />
            <FormControlLabel
                label={
                    <span className={classes.checkboxLabel}>{t('verify.unedittedFuzzy')}</span>
                }
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("fuzzy_match") ? true : false}
                        onChange={(e: any) => handleCheck(e, "fuzzy_match")}
                    />
                }
            />
        </Box>
    );

    return (
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            <b>{t('verify.common')}</b>
                        </span>
                    }
                    control={
                        <Checkbox
                            checked={isAllChecked ? true : false}
                            indeterminate={
                                checked.length !== 14 && isAllChecked ? true : false
                            }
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
                    {expand === "PO" ? (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.punctuationOptions')}
                        </Box>
                    ) : expand === "SO" ? (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.spaceOptions')}
                        </Box>
                    ) : expand === "VO" ? (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.variableOpt')}
                        </Box>
                    ) : expand === "FO" ? (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.forbiddenOpt')}
                        </Box>
                    ) : expand === "GO" ? (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.glossaryOptions')}
                        </Box>
                    ) : (
                        ""
                    )}

                    {expand === "PO" ? (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("incorrect_punctuation")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChild(e, "incorrect_punctuation")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkIncorrect')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("multiple_punctuation")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChild(e, "multiple_punctuation")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkMultiple')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("extra_spaces_punctuation")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) =>
                                                handleChild(e, "extra_spaces_punctuation")
                                            }
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkExtra')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("missing_spaces_punctuation")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) =>
                                                handleChild(e, "missing_spaces_punctuation")
                                            }
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkMissing')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("trailing_space")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChild(e, "trailing_space")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkTrailing')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("bracket_mismatch")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChild(e, "bracket_mismatch")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkBracketMis')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                punctuationChild.includes("source_target_mismatch")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChild(e, "source_target_mismatch")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkPunctuation')}
                                        </span>
                                    }
                                />
                            </Box>
                        </Box>
                    ) : expand === "SO" ? (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                spacesChild.includes("multiple_spaces") ? true : false
                                            }
                                            onChange={(e) => handleChild(e, "multiple_spaces")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkMiltiple')}
                                        </span>
                                    }
                                />

                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                spacesChild.includes("zero_spaces") ? true : false
                                            }
                                            onChange={(e) => handleChild(e, "zero_spaces")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.checkZero')}
                                        </span>
                                    }
                                />
                            </Box>
                        </Box>
                    ) : expand === "VO" ? (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Box mb={0.5}>
                                    <InputLabel shrink>
                                        <b>{t('verify.variableRegex')}</b>
                                    </InputLabel>
                                </Box>
                                <TextField
                                    variant="outlined"
                                    size="small"
                                    defaultValue="\{\d+}"
                                    onChange={handleVariable}
                                />
                                <Box mt={1}>
                                    <li>
                                        <b>\{`{\\d+}`}</b>{t('verify.matchExample')}: {"{0}"}, {"{1}"}, {"{2}"}
                                        {" "}
                                        ...
                                    </li>
                                </Box>
                            </Box>
                        </Box>
                    ) : expand === "FO" ? (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Typography style={{ fontSize: "14px", fontWeight: 'bold' }}>
                                    One word per line
                                </Typography>
                                <TextareaAutosize
                                    minRows={10}
                                    maxRows={10}
                                    value={forbidden}
                                    className={classes.textArea}
                                    onChange={handleForbidden}
                                />
                            </Box>
                        </Box>
                    ) : expand === "GO" ? (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <Box style={{ maxHeight: "370px", overflow: "auto" }}>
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
                                                            <TableCell style={{ textTransform: 'capitalize' }}>{t('verify.cTerm')}</TableCell>
                                                            <TableCell style={{ textTransform: 'capitalize' }}>{t('verify.cTranslation')}</TableCell>
                                                            <TableCell style={{ textTransform: 'capitalize' }}>{t('verify.cAction')}</TableCell>
                                                        </TableRow>
                                                    </TableHead>

                                                    <TableBody>
                                                        {rows.length === 0 ?
                                                            <TableRow>
                                                                <Box p={1}>
                                                                    <Typography className={classes.noTerm}>
                                                                        No term added
                                                                    </Typography>
                                                                </Box>
                                                            </TableRow> :
                                                            <>
                                                                {rows.map((row: any, i) => {
                                                                    return (
                                                                        <TableRow>
                                                                            {isEdit ? (
                                                                                <>
                                                                                    <TableCell className={classes.cellStyles}>
                                                                                        <TextField
                                                                                            variant="outlined"
                                                                                            size="small"
                                                                                            //
                                                                                            style={{ width: "100%" }}
                                                                                            value={row.firstname}
                                                                                            name="firstname"
                                                                                            onChange={(e) =>
                                                                                                handleInputChange(e, i)
                                                                                            }
                                                                                        />
                                                                                    </TableCell>

                                                                                    <TableCell className={classes.cellStyles}>
                                                                                        <TextField
                                                                                            variant="outlined"
                                                                                            size="small"
                                                                                            //
                                                                                            style={{ width: "100%" }}
                                                                                            value={row.lastname}
                                                                                            name="lastname"
                                                                                            onChange={(e) =>
                                                                                                handleInputChange(e, i)
                                                                                            }
                                                                                        />
                                                                                    </TableCell>

                                                                                    <TableCell
                                                                                        align="center"
                                                                                        className={classes.cellStyles}
                                                                                    >
                                                                                        {isEdit ? (
                                                                                            <Link
                                                                                                component="button"
                                                                                                variant="body2"
                                                                                                onClick={() => handleRemoveClick(i)}
                                                                                            >
                                                                                                {t('verify.remove')}
                                                                                            </Link>
                                                                                        ) : (
                                                                                            <Link
                                                                                                component="button"
                                                                                                variant="body2"
                                                                                                onClick={() => handleRemoveClick(i)}
                                                                                            >
                                                                                                {t('verify.remove')}
                                                                                            </Link>
                                                                                        )}
                                                                                    </TableCell>
                                                                                </>
                                                                            ) : (
                                                                                <>
                                                                                    <TableCell className={classes.cellStyles}>
                                                                                        <TextField
                                                                                            variant="outlined"
                                                                                            size="small"
                                                                                            //
                                                                                            style={{ width: "100%" }}
                                                                                            value={row.firstname}
                                                                                            name="firstname"
                                                                                            onChange={(e) =>
                                                                                                handleInputChange(e, i)
                                                                                            }
                                                                                        />
                                                                                    </TableCell>

                                                                                    <TableCell className={classes.cellStyles}>
                                                                                        <TextField
                                                                                            variant="outlined"
                                                                                            size="small"
                                                                                            //
                                                                                            style={{ width: "100%" }}
                                                                                            value={row.lastname}
                                                                                            name="lastname"
                                                                                            onChange={(e) =>
                                                                                                handleInputChange(e, i)
                                                                                            }
                                                                                        />
                                                                                    </TableCell>

                                                                                    <TableCell component="th" scope="row">
                                                                                        {isEdit ? (
                                                                                            <Link
                                                                                                component="button"
                                                                                                variant="body2"
                                                                                                onClick={() => handleRemoveClick(i)}
                                                                                            >
                                                                                                {t('verify.remove')}
                                                                                            </Link>
                                                                                        ) : (
                                                                                            <Link
                                                                                                component="button"
                                                                                                variant="body2"
                                                                                                onClick={() => handleRemoveClick(i)}
                                                                                            >
                                                                                                {t('verify.remove')}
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
                                                                                        className={classes.dialogBoxWrap}
                                                                                        aria-labelledby="alert-dialog-title"
                                                                                        aria-describedby="alert-dialog-description"
                                                                                        classes={{ paper: classes.paper }}
                                                                                        BackdropProps={{
                                                                                            style: { backgroundColor: 'transparent', boxShadow: 'none' }
                                                                                        }}
                                                                                    >
                                                                                        <DialogTitle
                                                                                            className={classes.dialogTitle}
                                                                                            id="alert-dialog-title"
                                                                                        >
                                                                                            {t('verify.confirmDelete')}
                                                                                        </DialogTitle>

                                                                                        {!clearAll ? (
                                                                                            <>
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
                                                                                                        onClick={() =>
                                                                                                            handleRemoveClick(i)
                                                                                                        }
                                                                                                        color="primary"
                                                                                                        variant="contained"
                                                                                                        autoFocus
                                                                                                    >
                                                                                                        {t('verify.yes')}
                                                                                                    </Button>
                                                                                                    <Button
                                                                                                        onClick={handleNo}
                                                                                                        autoFocus
                                                                                                    >
                                                                                                        {t('verify.no')}
                                                                                                    </Button>
                                                                                                </DialogActions>
                                                                                            </>
                                                                                        ) :


                                                                                            clearAll ? (
                                                                                                <>
                                                                                                    <DialogContent
                                                                                                        className={classes.dialogContent}
                                                                                                    >
                                                                                                        <DialogContentText id="alert-dialog-description">
                                                                                                            {t('verify.areYouSureAll')}
                                                                                                        </DialogContentText>
                                                                                                    </DialogContent>

                                                                                                    <DialogActions
                                                                                                        className={classes.dialogActions}
                                                                                                    >
                                                                                                        <Button
                                                                                                            onClick={() => handleClearAll()}
                                                                                                            color="primary"
                                                                                                            variant="contained"
                                                                                                            autoFocus
                                                                                                        >
                                                                                                            {t('verify.yes')}
                                                                                                        </Button>
                                                                                                        <Button
                                                                                                            onClick={handleNo}
                                                                                                            autoFocus
                                                                                                        >
                                                                                                            {t('verify.no')}
                                                                                                        </Button>
                                                                                                    </DialogActions>
                                                                                                </>
                                                                                            ) : (
                                                                                                ""
                                                                                            )}
                                                                                    </Dialog>
                                                                                </Box>
                                                                            )}
                                                                        </TableRow>
                                                                    );
                                                                })}
                                                            </>
                                                        }
                                                    </TableBody>
                                                </Table>
                                            </Box>
                                        </TableBody>
                                    </Table>
                                </Box>

                                <Box mt={2.5}>
                                    <Box>
                                        {isEdit ? (
                                            <Box
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                }}
                                            >
                                                <Box display="flex">
                                                    <Button
                                                        variant="contained"
                                                        color="primary"
                                                        onClick={handleAdd}
                                                    >
                                                        {t('common.addTerm')}
                                                    </Button>
                                                    <Box ml={1}>
                                                        <Button
                                                            variant="contained"
                                                            onClick={handleConfirmAll}
                                                            disabled={rows.length < 1 ? true : false}
                                                        >
                                                            {t('verify.clearAll')}
                                                        </Button>
                                                    </Box>
                                                </Box>

                                                <Box display="flex">
                                                    {rows.length !== 0 && (
                                                        <Box mr={1}>
                                                            {disable ? (
                                                                <Button
                                                                    variant="contained"
                                                                    color="primary"
                                                                    disabled
                                                                    onClick={handleSave}
                                                                >
                                                                    {t('verify.save')}
                                                                </Button>
                                                            ) : (
                                                                <Button
                                                                    variant="contained"
                                                                    color="primary"
                                                                    onClick={handleSave}
                                                                >
                                                                    {t('verify.save')}
                                                                </Button>
                                                            )}
                                                        </Box>
                                                    )}

                                                    <Button variant="contained" component="label">
                                                        {t('verify.import')} CSV/Excel
                                                        <input type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" hidden />
                                                    </Button>
                                                </Box>
                                            </Box>
                                        ) : (
                                            <Box
                                                style={{
                                                    display: "flex",
                                                    justifyContent: "space-between",
                                                }}
                                            >
                                                <Box display={'flex'} justifyContent={'center'} alignItems={'flex-start'}>
                                                    <Button
                                                        variant="contained"
                                                        color="primary"
                                                        onClick={handleAdd}
                                                    >
                                                        {t('common.addTerm')}
                                                    </Button>
                                                    <Box ml={1}>
                                                        <Button
                                                            variant="contained"
                                                            onClick={handleConfirmAll}
                                                            disabled={rows.length < 1 ? true : false}
                                                        >
                                                            {t('verify.clearAll')}
                                                        </Button>
                                                    </Box>
                                                    {/* <Button variant='contained' onClick={handleEdit}>
                                                    Edit
                                                </Button> */}
                                                </Box>

                                                <Box>
                                                    <Button variant="contained" component="label">
                                                        {t('verify.import')} CSV/Excel
                                                        <input type="file" accept=".csv, application/vnd.openxmlformats-officedocument.spreadsheetml.sheet, application/vnd.ms-excel" hidden />
                                                    </Button>
                                                </Box>
                                            </Box>
                                        )}
                                    </Box>
                                </Box>
                            </Box>
                        </Box>
                    ) : (
                        ""
                    )}

                    <Box className={classes.childFooter}>
                        <Button variant="contained" color="primary" onClick={handleClose}>
                            {t('verify.close')}
                        </Button>
                    </Box>
                </Box>
            </Modal>
        </Box>
    );
}