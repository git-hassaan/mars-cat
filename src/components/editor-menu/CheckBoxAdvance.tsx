import React from 'react';
import { Box, FormControlLabel, Checkbox, IconButton } from '@material-ui/core';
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
        let index = checked.findIndex((item:any) => item == 'spellCheck');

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

        let index = checked.findIndex((item:any) => item == 'machineTransCheck');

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
    
    const advance = (
        <Box sx={{ display: 'flex', flexDirection: 'column', ml: 3 }}>
            <FormControlLabel
                label="Spell Check"
                control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'spellCheck') >= 0 ? true : false} onChange={spellCheck} />}
            />
            <Box display={'flex'}>
                <FormControlLabel
                    label="Machine Translation Check"
                    control={<Checkbox className={classes.checkboxColor} checked={checked.findIndex((item:any) => item == 'machineTransCheck') >=0 ? true : false} onChange={machineTransCheck} />}
                />
                <IconButton aria-label="delete">
                    <SettingsIcon />
                </IconButton>
            </Box>
        </Box>
    );

    return (
        <Box>
            <Box>
                <FormControlLabel
                    label="Advance"
                    control={
                        <Checkbox
                            checked={checked.length == 2 ? true : false}
                            indeterminate={checked.length != 2 && isAllchecked ? true : false}
                            onChange={handleChangeAll}
                            className={classes.checkboxColor}
                        />
                    }
                />
                {advance}
            </Box>

            <Box mt={6} mb={2} fontSize={'16px'}>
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
                    label="Locked"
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
                    label="100% Match"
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
                    label="Context Match"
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
                    label="Reviewed"
                />
            </Box>


        </Box>



    )
}