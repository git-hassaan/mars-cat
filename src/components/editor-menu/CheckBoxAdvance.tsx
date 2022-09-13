import React from 'react';
import { Box, FormControlLabel, Checkbox, IconButton, Button, Modal, TextField, InputLabel, MenuItem } from '@material-ui/core';
import SettingsIcon from '@material-ui/icons/Settings';
import useStyles from './CheckBoxStyles';


export default function CheckBoxAdvance() {
    const classes = useStyles();
    const [checked, setChecked]:any = React.useState([]);
    const [isAllchecked, setIsAllChecked]:any = React.useState(0);

    const [state, setState] = React.useState({
        checkedLocked: true,
        checkedMatch: true,
        checkedContext: true,
        checkedReviewed: false,
    });

    const [open, setOpen] = React.useState(false);

    const handleOpen = () => {
      setOpen(true);
    };

    const handleClose = () => {
      setOpen(false);
    };

    const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setState({ ...state, [event.target.name]: event.target.checked });
    };

    const handleChangeAll = (event: React.ChangeEvent<HTMLInputElement>) => {
        if(event.target.checked) {
            setChecked([
                'spellCheck','machineTransCheck'
            ]);
            setIsAllChecked(1);
        } else {
            setChecked([]);
            setIsAllChecked(0);
        }
    };

    const spellCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        let index = checked.findIndex((item:any) => item === 'spellCheck');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'spellCheck']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'spellCheck';
                }),
            );
        }
    };

    const machineTransCheck = (event: React.ChangeEvent<HTMLInputElement>) => {

        let index = checked.findIndex((item:any) => item === 'machineTransCheck');

        if(event.target.checked && index < 0) {
            setChecked([...checked,'machineTransCheck']);
        } else {
            setChecked((checked:any) =>
                checked.filter((checkedItem:any) => {
                  return checkedItem !== 'machineTransCheck';
                }),
            );
        }
    };

    const translationEngine = [
        {
          value: 'Google',
          label: 'Google Translate',
        },
        {
          value: 'Microsoft',
          label: 'Microsoft Translate',
        },
        {
          value: 'Baidu',
          label: 'Baidu Translate',
        },
        {
          value: 'Pseudo',
          label: 'Pseudo Translate',
        },
      ];

    const [engine, setEngine] = React.useState('Google');

    const handleTextChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        setEngine(event.target.value);
    };
    
    const advance = (
        <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
            <FormControlLabel
                label={<span className={classes.checkboxLabel}>Spell Check</span>}
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item === 'spellCheck') >= 0 ? true : false} onChange={spellCheck} />}
            />
            <Box display={'flex'}>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}>Machine Translation Check</span>}
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item === 'machineTransCheck') >=0 ? true : false} onChange={machineTransCheck} />}
                />
                <IconButton className={classes.iconStyles} onClick={handleOpen} aria-label="delete">
                    <SettingsIcon />
                </IconButton>
            </Box>
        </Box>
    );

    return (
        <Box>
            <Box>
                <FormControlLabel
                    label={<span className={classes.checkboxLabel}><b>Advance</b></span>}
                    control={
                        <Checkbox
                            checked={checked.length === 2 ? true : false}
                            indeterminate={checked.length !== 2 && isAllchecked ? true : false}
                            onChange={handleChangeAll}
                            className={classes.checkboxColor}
                        />
                    }
                />
                {advance}
            </Box>

            <Box mt={6} mb={2} fontSize={'16px'} fontWeight={'bold'}>
                Exclude Segments
            </Box>

            <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                <FormControlLabel
                    control={
                    <Checkbox
                        checked={state.checkedLocked}
                        onChange={handleChange}
                        name="checkedLocked"
                        className={classes.checkboxColor}
                    />
                    }
                    label={<span className={classes.checkboxLabel}>Locked</span>}
                />

                <FormControlLabel
                    control={
                    <Checkbox
                        checked={state.checkedMatch}
                        onChange={handleChange}
                        name="checkedMatch"
                        className={classes.checkboxColor}
                    />
                    }
                    label={<span className={classes.checkboxLabel}>100% Match</span>}
                />

                <FormControlLabel
                    control={
                    <Checkbox
                        checked={state.checkedContext}
                        onChange={handleChange}
                        name="checkedContext"
                        className={classes.checkboxColor}
                    />
                    }
                    label={<span className={classes.checkboxLabel}>Context Match</span>}
                />

                <FormControlLabel
                    control={
                    <Checkbox
                        checked={state.checkedReviewed}
                        onChange={handleChange}
                        name="checkedReviewed"
                        className={classes.checkboxColor}
                    />
                    }
                    label={<span className={classes.checkboxLabel}>Reviewed</span>}
                />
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
                        Machine Translation Options
                    </Box>

                    <Box className={classes.modalBody}>
                        <Box sx={{ display: 'flex', flexDirection: 'column'}}>
                            <Box mb={0.5}>
                                <InputLabel shrink>
                                    <b>Engine</b>
                                </InputLabel>
                            </Box>
                            <TextField
                                id="outlined-select-currency"
                                select
                                variant='outlined'
                                size='small'
                                value={engine}
                                onChange={handleTextChange}
                               
                                >
                                {translationEngine.map((option:any) => (
                                    <MenuItem key={option.value} value={option.value}>
                                       <span className={classes.selectStyle}>
                                           {option.label}
                                        </span>
                                    </MenuItem>
                                ))}
                            </TextField>

                            <Box mb={0.5} mt={3}>
                                <InputLabel shrink>
                                    <b>Similarity threshold (%, 50% ~ 100%)</b>
                                </InputLabel>
                            </Box>
                            <TextField
                                size='small'
                                variant="outlined"
                                id="outlined-number"
                                type="number"
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{ inputProps: { min: 50, max: 100 } }}
                            />

                            <Box mb={0.5} mt={3}>
                                <InputLabel shrink>
                                    <b>Sample percentage (%, 1% ~ 100%)</b>
                                </InputLabel>
                            </Box>
                            <TextField
                                size='small'
                                variant="outlined"
                                id="outlined-number"
                                type="number"
                                InputLabelProps={{
                                    shrink: true,
                                }}
                                InputProps={{ inputProps: { min: 1, max: 100 } }}
                            />
                        </Box>
                    </Box> 
                
                    <Box className={classes.childFooter}>
                        <Button variant="contained" color="primary" onClick={handleClose}>Close</Button>
                    </Box>
                </Box>
            </Modal>  
        </Box>
    )
}