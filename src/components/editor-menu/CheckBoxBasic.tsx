import React, { useEffect, useState } from "react";
import {
    Box,
    FormControlLabel,
    Checkbox,
    IconButton,
    Button,
    Modal,
} from "@material-ui/core";
import SettingsIcon from "@material-ui/icons/Settings";
import useStyles from "./CheckBoxStyles";
import { IState } from "./ActionReducer";
import { useTranslation } from "react-i18next";

interface IProps {
    actionState: IState;
}
export default function CheckBoxBasic({ actionState }: IProps) {
    const classes = useStyles();
    const [isAllChecked, setIsAllChecked]: any = useState(0);
    const [sourceCheck, setSourceCheck] = useState(false);
    const [open, setOpen] = useState(false);
    const [checked, setChecked]: any = useState([]);
    const [childChecked, setChildChecked]: any = useState([]);

    useEffect(() => {
        let temp: any = [];
        let tempChild: any = [];
        let basicArray: any = actionState.basic;
        const basicFound: any = localStorage.getItem("basic");
        if (basicFound) {
            let basic: any = JSON.parse(basicFound);
            basicArray = basic;
            actionState.basic = basicArray;
        } else localStorage.setItem("basic", JSON.stringify(actionState.basic));

        basicArray.forEach((parent: any) => {
            if (parent.check === true) temp.push(parent.name);
            if (parent.expand)
                parent.expand.forEach((child: any) => {
                    if (child.check === true) tempChild.push(child.name);
                });
        });
        setChecked(temp);
        setChildChecked(tempChild);
    }, []);

    useEffect(() => {
        let check: any = localStorage.getItem("basic");
        if (check) localStorage.setItem("basic", JSON.stringify(actionState.basic));
        if (checked.length < 1) setIsAllChecked(0);
        else setIsAllChecked(1);
    }, [checked, childChecked]);

    const handleTargetExpand = () => {
        setOpen(!open);
        setSourceCheck(false);
    };
    const handleClose = () => {
        setOpen(!open);
    };
    const handleSourceExpand = () => {
        setSourceCheck(true);
        setOpen(!open);
    };
    const handleChange = (
        event: React.ChangeEvent<HTMLInputElement>,
        name: any
    ) => {
        if (event.target.checked) {
            actionState.basic.forEach((parent: any) => {
                if (parent.expand) {
                    parent.expand.forEach((child: any) => {
                        if (child.name === name) {
                            if (parent.check === false) {
                                parent.check = true;
                                setChecked([...checked, parent.name]);
                            }
                            child.check = true;
                            setChildChecked([...childChecked, child.name]);
                        }
                    });
                }
            });
        } else {
            actionState.basic.forEach((parent: any) => {
                if (parent.expand) {
                    parent.expand.forEach((child: any) => {
                        if (child.name === name) {
                            child.check = false;
                            setChildChecked((childChecked: any) =>
                                childChecked.filter((checkedItem: any) => {
                                    return checkedItem !== name;
                                })
                            );
                        }
                    });
                }
            });
        }
    };

    const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        let tempCheck = checked;
        let tempChild = childChecked;
        if (event.target.checked) {
            actionState.basic.forEach((item: any) => {
                item.check = true;
                tempCheck.push(item.name);
                if (item.expand) {
                    item.expand.forEach((child: any) => {
                        child.check = true;
                        tempChild.push(child.name);
                    });
                }
            });
            setChecked(tempCheck);
            setChildChecked(tempChild);
            setIsAllChecked(1);
        } else {
            actionState.basic.forEach((item: any) => {
                item.check = false;
                if (item.expand) {
                    item.expand.forEach((el: any) => (el.check = false));
                }
            });
            setChecked([]);
            setIsAllChecked(0);
            setChildChecked([]);
        }
    };

    const handleCheck = (
        event: React.ChangeEvent<HTMLInputElement>,
        name: any
    ) => {
        let temp = childChecked;
        if (event.target.checked) {
            actionState.basic.forEach((parent: any) => {
                if (parent.name === name) {
                    parent.check = true;
                    if (parent.expand) {
                        parent.expand.forEach((child: any) => {
                            child.check = true;
                            temp.push(child.name);
                        });
                    }
                }
            });
            setIsAllChecked(1);
            setChecked([...checked, name]);
            setChildChecked(temp);
        } else {
            actionState.basic.forEach((parent: any) => {
                if (parent.name === name) {
                    parent.check = false;
                    if (parent.expand) {
                        parent.expand.forEach((child: any) => {
                            child.check = false;
                            setChildChecked((childChecked: any) =>
                                childChecked.filter((checkedItem: any) => {
                                    return checkedItem !== child.name;
                                })
                            );
                        });
                    }
                }
            });
            setChecked((checked: any) =>
                checked.filter((checkedItem: any) => {
                    return checkedItem !== name;
                })
            );
        }
    };

    const { t } = useTranslation()
    const basic = (
        <Box sx={{ display: "flex", flexDirection: "column", ml: 3 }}>
            <Box display={"flex"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            {t('verify.inconsistencyInTarget')}
                        </span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("inconsistency_target") ? true : false}
                            onChange={(e) => handleCheck(e, "inconsistency_target")}
                        />
                    }
                />
                <IconButton className={classes.iconStyles} onClick={handleTargetExpand}>
                    <SettingsIcon />
                </IconButton>
            </Box>

            <Box display={"flex"}>
                <FormControlLabel
                    label={
                        <span className={classes.checkboxLabel}>
                            {t('verify.inconsistencyInSource')}
                        </span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.includes("inconsistency_source") ? true : false}
                            onChange={(e) => handleCheck(e, "inconsistency_source")}
                        />
                    }
                />
                <IconButton className={classes.iconStyles} onClick={handleSourceExpand}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>
                    {t('verify.emptyTranslation')}
                </span>}
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("empty_translation") ? true : false}
                        onChange={(e) => handleCheck(e, "empty_translation")}
                    />
                }
            />
            <FormControlLabel
                label={
                    <span className={classes.checkboxLabel}>
                        {t('common.targetSame')}
                    </span>
                }
                control={
                    <Checkbox
                        className={classes.checkboxColor}
                        checked={checked.includes("target_same_source") ? true : false}
                        onChange={(e) => handleCheck(e, "target_same_source")}
                    />
                }
            />
        </Box>
    );

    return (
        <Box sx={{ display: "flex", justifyContent: "space-between" }}>
            <Box>
                <FormControlLabel
                    className={classes.checkboxLabel}
                    label={
                        <span className={classes.checkboxLabel}>
                            <b>{t('verify.basic')}</b>
                        </span>
                    }
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={isAllChecked ? true : false}
                            indeterminate={
                                checked.length !== 4 && isAllChecked ? true : false
                            }
                            onChange={handleChangeAll}
                        />
                    }
                />
                {basic}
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
                    {!sourceCheck ? (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.inconsistencyTargetOpt')}
                        </Box>
                    ) : (
                        <Box className={classes.childTitle} id="child-modal-title">
                            {t('verify.inconsistencySourceOpt')}
                        </Box>
                    )}

                    {!sourceCheck ? (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                childChecked.includes("ignore_case_t") ? true : false
                                            }
                                            onChange={(e) => handleChange(e, "ignore_case_t")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.ignoreCase')}
                                        </span>
                                    }
                                />
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                childChecked.includes("ignore_tags_t") ? true : false
                                            }
                                            onChange={(e) => handleChange(e, "ignore_tags_t")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.ignoreTags')}
                                        </span>
                                    }
                                />
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                childChecked.includes("ignore_punctuation_t")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChange(e, "ignore_punctuation_t")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.ignorePunctuation')}
                                        </span>
                                    }
                                />
                            </Box>
                        </Box>
                    ) : (
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: "flex", flexDirection: "column" }}>
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                childChecked.includes("ignore_case") ? true : false
                                            }
                                            onChange={(e) => handleChange(e, "ignore_case")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.ignoreCase')}
                                        </span>
                                    }
                                />
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                childChecked.includes("ignore_tags") ? true : false
                                            }
                                            onChange={(e) => handleChange(e, "ignore_tags")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.ignoreTags')}

                                        </span>
                                    }
                                />
                                <FormControlLabel
                                    control={
                                        <Checkbox
                                            checked={
                                                childChecked.includes("ignore_punctuation")
                                                    ? true
                                                    : false
                                            }
                                            onChange={(e) => handleChange(e, "ignore_punctuation")}
                                            className={classes.checkboxColor}
                                        />
                                    }
                                    label={
                                        <span className={classes.checkboxLabel}>
                                            {t('verify.ignorePunctuation')}
                                        </span>
                                    }
                                />
                            </Box>
                        </Box>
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


