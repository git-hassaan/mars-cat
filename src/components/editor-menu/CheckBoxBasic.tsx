import React from 'react';
import { Box, FormControlLabel, Checkbox, IconButton, Button, Modal } from '@material-ui/core';
import SettingsIcon from '@material-ui/icons/Settings';
import useStyles from './CheckBoxStyles';

export default function CheckBoxBasic() {
    const classes = useStyles();
    const [checked, setChecked]:any = React.useState([]);
    const [isAllchecked, setIsAllChecked]:any = React.useState(0);

    const [sourceCheck, setSourceCheck] = React.useState(false);

    const [open, setOpen] = React.useState(false);
    const handleOpen = () => {
      setOpen(true);
      setSourceCheck(false);
    };
    const handleClose = () => {
      setOpen(false);
    };

    const handleSourceOpen = () =>{
        setSourceCheck(true);
        setOpen(true);
    }

    // Child Modal Checkbox States

    const [state, setState] = React.useState({
        checkedCase: true,
        checkedTags: true,
        checkedPunctuation: true,
        checkedCaseSource: true,
        checkedTagsSource: true,
        checkedPunctuationSource: true,
    });

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setState({ ...state, [event.target.name]: event.target.checked });
    };

    // Parent Modal

    const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(event.target.checked) {
            setChecked([
                'target','source','emptyTrans','inconsistency'
            ]);
            setIsAllChecked(1);
        } else {
            setChecked([]);
            setIsAllChecked(0);
        }
    };

    const handleTarget = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item === 'target');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'target']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'target';
                }),
            );
        }
    };

    const handleSource = (event: React.ChangeEvent<HTMLInputElement>) => {

        let index = checked.findIndex((item:any) => item === 'source');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'source']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'source';
                }),
            );
        }

        // setChecked([checked[0], event.target.checked, checked[2], checked[3]]);
    };

    const handleEmptyTranslation = (event: React.ChangeEvent<HTMLInputElement>) => {

        let index = checked.findIndex((item:any) => item === 'emptyTrans');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'emptyTrans']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'emptyTrans';
                }),
            );
        }

        // setChecked([checked[0], checked[1], event.target.checked, checked[3]]);
    };

    const handleInconsistency = (event: React.ChangeEvent<HTMLInputElement>) => {

        let index = checked.findIndex((item:any) => item === 'inconsistency');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'inconsistency']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'inconsistency';
                }),
            );
        }
        
        // setChecked([checked[0], checked[1], checked[2], event.target.checked]);
    };

    const basic = (
        <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Inconsistency in Target</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item === 'target') >= 0 ?true : false} onChange={handleTarget} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleOpen}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Inconsistency in Source</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item === 'source') >= 0 ? true : false} onChange={handleSource} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleSourceOpen}>
                    <SettingsIcon />
                </IconButton>
            </Box>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Empty Translation</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item === 'emptyTrans') >= 0 ? true : false} onChange={handleEmptyTranslation} />}
            />
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Inconsistency in Source</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item === 'inconsistency') >=0 ? true : false} onChange={handleInconsistency} />}
            />
        </Box>
    );

    return (
        <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
            <Box>
                <FormControlLabel
                    className={classes.checkboxLabel}
                    label={<span className={classes.checkboxLabel}><b>Basic</b></span>}
                    control={
                        <Checkbox
                            className={classes.checkboxColor}
                            checked={checked.length === 4 ? true : false}
                            indeterminate={checked.length !== 4 && isAllchecked ? true : false}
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
                    {!sourceCheck ?
                        <Box className={classes.childTitle} id="child-modal-title">
                            Inconsistency Target Options
                        </Box>:
                        <Box className={classes.childTitle} id="child-modal-title">
                            Inconsistency Source Options
                        </Box>
                    } 

                    {!sourceCheck ?
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedCase}
                                        onChange={handleChange}
                                        name="checkedCase"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label={<span className={classes.checkboxLabel}>Ignore case</span>}
                                />

                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedTags}
                                        onChange={handleChange}
                                        name="checkedTags"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label={<span className={classes.checkboxLabel}>Ignore tags</span>}
                                />

                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedPunctuation}
                                        onChange={handleChange}
                                        name="checkedPunctuation"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label={<span className={classes.checkboxLabel}>Ignore and punctuation</span>}
                                />
                            </Box>
                        </Box> : 
                        <Box className={classes.modalBody}>
                            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedCaseSource}
                                        onChange={handleChange}
                                        name="checkedCaseSource"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label={<span className={classes.checkboxLabel}>Ignore case</span>}
                                />

                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedTagsSource}
                                        onChange={handleChange}
                                        name="checkedTagsSource"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label={<span className={classes.checkboxLabel}>Ignore tags</span>}
                                />

                                <FormControlLabel
                                    control={
                                    <Checkbox
                                        checked={state.checkedPunctuationSource}
                                        onChange={handleChange}
                                        name="checkedPunctuationSource"
                                        className={classes.checkboxColor}
                                    />
                                    }
                                    label={<span className={classes.checkboxLabel}>Ignore and punctuation</span>}
                                />
                            </Box>
                        </Box>
                    }
                    
                    <Box className={classes.childFooter}>
                        <Button variant="contained" color="primary" onClick={handleClose}>Close</Button>
                    </Box>
                </Box>
            </Modal>     
        </Box>
    )
}