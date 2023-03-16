import React, { useEffect, useState } from "react";
import {
    Box,
    FormControlLabel,
    Checkbox,
    IconButton,
    Button,
    Modal,
    TextField,
    InputLabel,
    MenuItem,
} from "@material-ui/core";
import SettingsIcon from "@material-ui/icons/Settings";
import useStyles from "./CheckBoxStyles";
import { IState } from "./ActionReducer";
import { useTranslation } from "react-i18next";

interface IProps {
    actionState: IState;
}
export default function CheckBoxAdvance({ actionState }: IProps) {
    const classes = useStyles();
    const [open, setOpen] = useState(false);
    const [checked, setChecked]: any = useState([]);
    const [excluded, setExcluded]: any = useState([]);
    const [isAllChecked, setIsAllChecked]: any = useState(0);
    const [isAllExcluded, setIsAllExcluded]: any = useState(0);
    const [childValue, setChildValue]: any = useState({
        engine: "",
        similarity: "",
        percentage: "",
        showDiff: false,
    });
    // const [showDiff, setShowDiff]: any = useState([]);


    useEffect(() => {
        let temp: any = [];
        let tempChild = childValue;
        let exclude = excluded;

        // let tempShowDiff: any = [];

        let advanceArray: any = actionState.advance;
        let excludeArray: any = actionState.excludeSegments;

        const advanceFound: any = localStorage.getItem("advance");
        const excludeFound: any = localStorage.getItem("exclude");
        if (advanceFound) {
            const advance: any = JSON.parse(advanceFound);
            advanceArray = advance;
            actionState.advance = advance;
        } else localStorage.setItem("advance", JSON.stringify(actionState.advance));

        if (excludeFound) {
            const excludeSeg: any = JSON.parse(excludeFound);
            excludeArray = excludeSeg;
            actionState.excludeSegments = excludeSeg;
        } else
            localStorage.setItem(
                "exclude",
                JSON.stringify(actionState.excludeSegments)
            );

        advanceArray.forEach((parent: any) => {
            if (parent.check === true) {
                temp.push(parent.name);
            }
            if (parent.expand) {
                parent.expand.forEach((child: any) => {
                    if (child.name === "engine") {
                        tempChild.engine = child.value;
                    } else if (child.name === "similarity") {
                        tempChild.similarity = child.value;
                    } else if (child.name === "percentage") {
                        tempChild.percentage = child.value;
                    }
                    else if (child.name === "showDiff") {
                        tempChild.showDiff = child.value;
                    }
                });
            }
        });
        excludeArray.forEach((item: any) => {
            if (item.check === true) exclude.push(item.name);
        });

        // setShowDiff(tempShowDiff);

        setChecked(temp);
        setChildValue(tempChild);
        setExcluded(exclude);
    }, []);

    useEffect(() => {
        const check = localStorage.getItem("advance");
        const check1 = localStorage.getItem("exclude");
        if (check)
            localStorage.setItem("advance", JSON.stringify(actionState.advance));
        if (check1)
            localStorage.setItem(
                "exclude",
                JSON.stringify(actionState.excludeSegments)
            );

        if (checked.length < 1) setIsAllChecked(0);
        else setIsAllChecked(1);
        if (excluded.length < 1) setIsAllExcluded(0);
        else setIsAllExcluded(1);
    }, [checked, excluded, childValue]);

    const handleOpen = () => {
        setOpen(true);
    };

    const handleClose = () => {
        setOpen(false);
        let temp = childValue;
        if (temp.similarity > 100) temp.similarity = 100;
        else if (temp.similarity < 50) temp.similarity = 50;
        if (temp.percentage > 100) temp.percentage = 100;
        else if (temp.percentage < 1) temp.percentage = 1;
        setChildValue(temp);
    };

    const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        let tempCheck = checked;
        let temp = childValue;
        if (event.target.checked) {
            actionState.advance.forEach((parent: any) => {
                parent.check = true;
                tempCheck.push(parent.name);
                if (parent.expand) {
                    parent.expand.forEach((child: any) => {
                        if (child.name === "engine") {
                            temp.engine = child.value;
                        }
                        if (child.name === "similarity") {
                            temp.similarity = child.value;
                        }
                        if (child.name === "percentage") {
                            temp.percentage = child.value;
                        }
                    });
                }
            });
            setChecked(tempCheck);
            setChildValue(temp);
            setIsAllChecked(1);
        } else {
            actionState.advance.forEach((item: any) => {
                item.check = false;
                if (item.expand) {
                    item.expand.forEach((el: any) => (el.check = false));
                }
            });
            setChecked([]);
            setIsAllChecked(0);
            setChildValue(temp);
        }
    };

    const handleCheck = (event: any, name: any) => {
        let temp = childValue;
        let flag = false;
        if (event.target.checked) {
            actionState.advance.forEach((parent: any) => {
                if (parent.name === name) {
                    parent.check = true;
                    if (parent.expand) {
                        flag = true;
                        parent.expand.forEach((child: any) => {
                            if (child.name === "engine") {
                                temp.engine = child.value;
                            }
                            if (child.name === "similarity") {
                                temp.similarity = child.value;
                            }
                            if (child.name === "percentage") {
                                temp.percentage = child.value;
                            }
                        });
                    }
                }
            });
            setChecked([...checked, name]);
            if (flag) setChildValue(temp);
        } else {
            actionState.advance.forEach((parent: any) => {
                if (parent.name === name) parent.check = false;
            });
            setChecked(checked.filter((checkedItem: any) => checkedItem !== name));
        }
    };

    const handleExcludeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        let temp = excluded;
        if (event.target.checked) {
            actionState.excludeSegments.forEach((item: any) => {
                item.check = true;
                temp.push(item.name);
            });
            setExcluded(temp);
            setIsAllExcluded(1);
        } else {
            actionState.excludeSegments.forEach((item: any) => (item.check = false));
            setExcluded([]);
            setIsAllExcluded(0);
        }
    };

    const handleExclude = (event: any, name: any) => {
        if (event.target.checked) {
            actionState.excludeSegments.forEach((item: any) => {
                if (item.name === name) item.check = true;
            });
            setExcluded([...excluded, name]);
        } else {
            actionState.excludeSegments.forEach((item: any) => {
                if (item.name === name) item.check = false;
            });
            setExcluded(excluded.filter((checkedItem: any) => checkedItem !== name));
        }
    };

    const translationEngine = [
        {
            value: "Google",
            label: "Google Translate",
        },
        {
            value: "Microsoft",
            label: "Microsoft Translate",
        },
        {
            value: "Baidu",
            label: "Baidu Translate",
        },
        {
            value: "Pseudo",
            label: "Pseudo Translate",
        },
    ];

    const handleEngine = (event: any) => {
        actionState.advance[1].expand[0].value = event.target.value;
        setChildValue({ ...childValue, engine: event.target.value });
    };
    const handleSimilarity = (event: React.ChangeEvent<HTMLInputElement>) => {
        actionState.advance[1].expand[1].value = event.target.value;
        setChildValue({ ...childValue, similarity: event.target.value });
    };
    const handlePercentage = (event: any) => {
        actionState.advance[1].expand[2].value = event.target.value;
        setChildValue({ ...childValue, percentage: event.target.value });
    };

    const { t } = useTranslation();

    const advance = (
        <Box sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>{t('verify.spellCheck')}</span>}
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("spell_check") ? true : false}
                        onChange={(e) => handleCheck(e, "spell_check")}
                    />
                }
            />
            <Box display={"flex"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            {t('verify.mtCheck')}
                        </span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("translation") ? true : false}
                            onChange={(e) => handleCheck(e, "translation")}
                        />
                    }
                />
                <IconButton
                    className={classes.iconStyles}
                    onClick={handleOpen}
                    aria-label="delete"
                >
                    <SettingsIcon />
                </IconButton>
            </Box>
        </Box>
    );

    const handleChange = (
        event: any,
    ) => {
        let temp: any = false;
        // console.log(actionState.advance[1].expand[3], "AAAAAAAA")
        if (event.target.checked) {
            actionState.advance[1].expand[3].value = event.target.checked;
            temp = true;
        }
        else {
            actionState.advance[1].expand[3].value = event.target.checked;
            temp = false;
        }

        setChildValue({ ...childValue, showDiff: temp });


    };

    return (
        <Box>
            <Box>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            <b>{t('verify.advance')}</b>
                        </span>
                    }
                    control={
                        <Checkbox
                            checked={isAllChecked ? true : false}
                            indeterminate={
                                checked.length !== 2 && isAllChecked ? true : false
                            }
                            onChange={handleChangeAll}
                            className={classes.checkboxColor}
                        />
                    }
                />
                {advance}
            </Box>

            <Box mt={6} fontSize={"16px"} fontWeight={"bold"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            <b>{t('verify.excludeSegments')}</b>
                        </span>
                    }
                    control={
                        <Checkbox
                            checked={isAllExcluded ? true : false}
                            indeterminate={
                                excluded.length !== 4 && isAllExcluded ? true : false
                            }
                            onChange={handleExcludeAll}
                            className={classes.checkboxColor}
                        />
                    }
                />

                <Box sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={excluded.includes("locked") ? true : false}
                                onChange={(e) => handleExclude(e, "locked")}
                                className={classes.checkboxColor}
                            />
                        }
                        label={<span className={classes.checkboxLabel}>{t('verify.locked')}</span>}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={excluded.includes("100_matched") ? true : false}
                                onChange={(e) => handleExclude(e, "100_matched")}
                                className={classes.checkboxColor}
                            />
                        }
                        label={<span className={classes.checkboxLabel}>{t('verify.hundredMatch')}</span>}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={excluded.includes("context_match") ? true : false}
                                onChange={(e) => handleExclude(e, "context_match")}
                                className={classes.checkboxColor}
                            />
                        }
                        label={<span className={classes.checkboxLabel}>{t('verify.contextMatch')}</span>}
                    />

                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={excluded.includes("reviewed") ? true : false}
                                onChange={(e) => handleExclude(e, "reviewed")}
                                className={classes.checkboxColor}
                            />
                        }
                        label={<span className={classes.checkboxLabel}>{t('common.reviewed')}</span>}
                    />
                </Box>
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
                    <Box className={classes.childTitle} id="child-modal-title">
                        {t('verify.mtOpt')}
                    </Box>

                    <Box className={classes.modalBody}>
                        <Box sx={{ display: "flex", flexDirection: "column" }}>
                            <Box mb={0.5}>
                                <InputLabel shrink>
                                    <b>{t('verify.engine')}</b>
                                </InputLabel>
                            </Box>
                            <TextField
                                id="outlined-select-currency"
                                select
                                variant="outlined"
                                size="small"
                                value={childValue.engine}
                                onChange={handleEngine}
                            >
                                {translationEngine.map((option: any) => (
                                    <MenuItem key={option.value} value={option.value}>
                                        <span className={classes.selectStyle}>{option.label}</span>
                                    </MenuItem>
                                ))}
                            </TextField>

                            <Box mb={0.5} mt={3}>
                                <InputLabel shrink>
                                    <b>{t('verify.similarityThreshold')}</b>
                                </InputLabel>
                            </Box>
                            <TextField
                                size="small"
                                variant="outlined"
                                id="outlined-number"
                                type="number"
                                value={childValue.similarity}
                                onChange={handleSimilarity}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{ inputProps: { min: 50, max: 100 } }}
                            />

                            <Box mb={0.5} mt={3}>
                                <InputLabel shrink>
                                    <b>{t('verify.samplePercentage')}</b>
                                </InputLabel>
                            </Box>
                            <TextField
                                size="small"
                                variant="outlined"
                                id="outlined-number"
                                type="number"
                                value={childValue.percentage}
                                onChange={handlePercentage}
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{ inputProps: { min: 1, max: 100 } }}
                            />

                            <Box mt={1}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={childValue.showDiff}
                                            onChange={(e) => handleChange(e)}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            Show diff
                                        </span>
                                    }
                                />
                            </Box>
                        </Box>
                    </Box>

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


