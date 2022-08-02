import React from 'react';
import { Box, FormControlLabel, Checkbox } from '@material-ui/core';


export default function CheckBoxAdvance() {

    const [checked, setChecked]:any = React.useState([]);
    const [isAllchecked, setIsAllChecked]:any = React.useState(0);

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
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'spellCheck') >= 0 ? true : false} onChange={spellCheck} />}
            />
            <FormControlLabel
                label="Machine Translation Check"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'machineTransCheck') >=0 ? true : false} onChange={machineTransCheck} />}
            />
        </Box>
    );

    return (
        <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
        <Box>
            <FormControlLabel
                label="Advance"
                control={
                    <Checkbox
                        checked={checked.length == 2 ? true : false}
                        indeterminate={checked.length != 2 && isAllchecked ? true : false}
                        onChange={handleChangeAll}
                    />
                }
            />
            {advance}
        </Box>                           
    </Box>

    )
}