import React from 'react';
import { Box, FormControlLabel, Checkbox, IconButton, Button, Modal, TextField, InputLabel, TextareaAutosize } from '@material-ui/core';
import SettingsIcon from '@material-ui/icons/Settings';
import useStyles from './CheckBoxStyles';

export default function CheckBoxCommon() {
    const classes = useStyles();
    const [checked, setChecked]:any = React.useState([]);
    const [isAllChecked, setIsAllChecked]:any = React.useState(0);


    const [spaceCheck, setSpaceCheck] = React.useState(false);
    const [variableCheck, setVariableCheck] = React.useState(false);
    const [forbiddenWordCheck, setForbiddenWordCheck] = React.useState(false);

    const [open, setOpen] = React.useState(false);

    const handleOpen = () => {
      setOpen(true);
      setSpaceCheck(false);
      setVariableCheck(false);
      setForbiddenWordCheck(false);
    };
    const handleClose = () => {
      setOpen(false);
    };

    const handleSpaceOpen = () =>{
        setSpaceCheck(true);
        setOpen(true);
        setVariableCheck(false);
        setForbiddenWordCheck(false);
    }

    const handleVariableMismatch = () => {
        setVariableCheck(true);
        setOpen(true);
        setForbiddenWordCheck(false);
        setSpaceCheck(false);
    }

    const handleForbiddenWords = () => {
        setOpen(true);
        setForbiddenWordCheck(true);
        setSpaceCheck(false);
        setVariableCheck(false);
    }

    // Child Modal Checkbox States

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



    const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(event.target.checked) {
            setChecked([
                'punctuationMismatch','tagMismatch','urlMismatch','caseMismatch', 'upperCase', 'alphanumeric', 'numeric', 'variable','keyTerm', 'spacesCheck', 'repeatedWords', 'forbiddenWords', 'notConfirmed', 'fuzzyMatch'
            ]);
            setIsAllChecked(1);
        } else {
            setChecked([]);
            setIsAllChecked(0);
        }
    };

    const punctuationMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        
        let index = checked.findIndex((item:any) => item == 'punctuationMismatch');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'punctuationMismatch']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'punctuationMismatch';
                }),
            );
        }
    };

    const tagMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'tagMismatch');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'tagMismatch']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'tagMismatch';
                }),
            );
        }
    };

    const urlMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'urlMismatch');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'urlMismatch']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'urlMismatch';
                }),
            );
        }
    };

    const caseMismatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'caseMismatch');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'caseMismatch']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'caseMismatch';
                }),
            );
        }
    };

    const upperCase = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'upperCase');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'upperCase']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'upperCase';
                }),
            );
        }
    };

    const alphanumeric = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'alphanumeric');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'alphanumeric']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'alphanumeric';
                }),
            );
        }
    };

    const numeric = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'numeric');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'numeric']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'numeric';
                }),
            );
        }
    };

    const variable = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'variable');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'variable']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'variable';
                }),
            );
        }
    };

    const keyTerm = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'keyTerm');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'keyTerm']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'keyTerm';
                }),
            );
        }
    };

    const spacesCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'spacesCheck');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'spacesCheck']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'spacesCheck';
                }),
            );
        }
    };

    const repeatedWords = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'repeatedWords');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'repeatedWords']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'repeatedWords';
                }),
            );
        }
    };

    const forbiddenWords = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'forbiddenWords');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'forbiddenWords']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'forbiddenWords';
                }),
            );
        }
    };

    const notConfirmed = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'notConfirmed');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'notConfirmed']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'notConfirmed';
                }),
            );
        }
    };

    const fuzzyMatch = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item == 'fuzzyMatch');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'fuzzyMatch']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'fuzzyMatch';
                }),
            );
        }
    };

    const common = (
        <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
            <Box display={'flex'}>
               <FormControlLabel
                    label="Punctuation Mismatch"
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'punctuationMismatch') >= 0 ? true : false} onChange={punctuationMismatch} />}
                />
                <IconButton onClick={handleOpen}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label="Tag Mismatch"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'tagMismatch')>=0 ?true:false} onChange={tagMismatch} />}
            />
            <FormControlLabel
                label="URL Mismatch"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'urlMismatch')>=0 ?true:false} onChange={urlMismatch} />}
            />
            <FormControlLabel
                label="Camel Case Mismatch"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'caseMismatch')>=0 ?true:false} onChange={caseMismatch} />}
            />

            <FormControlLabel
                label="All Uppercase Mismatch"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'upperCase')>=0 ?true:false} onChange={upperCase} />}
            />
            <FormControlLabel
                label="Alphanumeric Mismatch"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'alphanumeric')>=0 ?true:false} onChange={alphanumeric} />}
            />
            <FormControlLabel
                label="Numeric Mismatch"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'numeric')>=0 ?true:false} onChange={numeric} />}
            />
            <Box display={'flex'}>
                <FormControlLabel
                    label="Variable/Placeholder Mismatch"
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'variable')>=0 ?true:false} onChange={variable} />}
                />
                <IconButton onClick={handleVariableMismatch}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={'flex'}>
                <FormControlLabel
                    label="Key Term Mismatch"
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'keyTerm')>=0 ?true:false} onChange={keyTerm} />}
                />
                <IconButton aria-label="delete">
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={'flex'}>
                <FormControlLabel
                    label="Spaces Check"
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'spacesCheck')>=0 ?true:false} onChange={spacesCheck} />}
                />
                <IconButton onClick={handleSpaceOpen}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label="Repeated Words"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'repeatedWords')>=0 ?true:false} onChange={repeatedWords} />}
            />
            <Box display={'flex'}>
                <FormControlLabel
                    label="Forbidden Words"
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'forbiddenWords')>=0 ?true:false} onChange={forbiddenWords} />}
                />
                <IconButton onClick={handleForbiddenWords}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label="Translation not Confirmed"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'notConfirmed')>=0 ?true:false} onChange={notConfirmed} />}
            />

            <FormControlLabel
                label="Unedited Fuzzy Match"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'fuzzyMatch')>=0 ?true:false} onChange={fuzzyMatch} />}
            />

        </Box>
    );

    return (
        <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
            <Box>
                <FormControlLabel
                    label="Common"
                    control={
                        <Checkbox
                            checked={checked.length == 14 ? true:false}
                            indeterminate={checked.length != 14 && isAllChecked ? true : false}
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
            >
                <Box className={classes.modalStyles}>
                    {!spaceCheck && !variableCheck && !forbiddenWordCheck ?
                        <Box className={classes.childTitle} id="child-modal-title">
                            Punctuation Options
                        </Box>:
                        spaceCheck ?
                        <Box className={classes.childTitle} id="child-modal-title">
                            Space Options
                        </Box>:
                        variableCheck ?
                        <Box className={classes.childTitle} id="child-modal-title">
                            Variable Options
                        </Box>:
                        forbiddenWordCheck ? 
                        <Box className={classes.childTitle} id="child-modal-title">
                            Forbidden words Options
                        </Box>:''
                    } 

                    {!spaceCheck && !variableCheck && !forbiddenWordCheck ?
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedIncorrectPunct}
                                        onChange={handleChange}
                                        name="checkedIncorrectPunct"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label="Check incorrect punctuation"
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
                                    label="Check multiple punctuation"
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
                                    label="Check extra spaces before punctuation (, . ! ? ; :)"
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
                                    label="Check missing space after punctuation (, . ! ? ; :)"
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
                                    label="Check trailing space"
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
                                    label="Check bracket mismatch"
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
                                    label="Check punctuation mismatch (Source -> Target)"
                                />
                            </Box>
                        </Box> : 
                         spaceCheck ?
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedMultipleSpaces}
                                        onChange={handleChange}
                                        name="checkedMultipleSpaces"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label="Check multiple spaces"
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
                                    label="Check zero width spaces (Non-printing characters)"
                                />

                            </Box>
                        </Box>:
                        variableCheck ?
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                                <Box mb={0.5}>
                                    <InputLabel shrink>
                                        <b>Variable Regex</b>
                                    </InputLabel>
                                </Box>
                                <TextField 
                                    variant="outlined" 
                                    size="small"
                                />
                                <Box mt={1}><li><b>\{`{\\d+}`}</b> match example: {'{0}'}, {'{1}'}, {'{2}'} ...</li></Box>
                            </Box>
                        </Box>:
                        forbiddenWordCheck ?
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                            <TextareaAutosize
                                minRows={10}
                                maxRows={10}
                                className={classes.textArea}
                            />
                            </Box>
                        </Box>:''
                    }
                    
                    <Box className={classes.childFooter}>
                        <Button variant="contained" color="primary" onClick={handleClose}>Close</Button>
                    </Box>
                </Box>
            </Modal>     

        </Box>
    )

}