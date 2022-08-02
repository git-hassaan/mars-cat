import React from 'react';
import { Box, FormControlLabel, Checkbox } from '@material-ui/core';


export default function CheckBoxBasic() {

    const [checked, setChecked]:any = React.useState([]);
    const [isAllchecked, setIsAllChecked]:any = React.useState(0);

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
        let index = checked.findIndex((item:any) => item == 'target');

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

        let index = checked.findIndex((item:any) => item == 'source');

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

        let index = checked.findIndex((item:any) => item == 'emptyTrans');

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

        let index = checked.findIndex((item:any) => item == 'inconsistency');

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
            <FormControlLabel
                label="Inconsistency in Target"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'target')>=0 ?true:false} onChange={handleTarget} />}
            />
            <FormControlLabel
                label="Inconsistency in Source"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'source')>=0 ?true:false} onChange={handleSource} />}
            />
            <FormControlLabel
                label="Empty Translation"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'emptyTrans')>=0 ?true:false} onChange={handleEmptyTranslation} />}
            />
            <FormControlLabel
                label="Inconsistency in Source"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'inconsistency')>=0 ?true:false} onChange={handleInconsistency} />}
            />
        </Box>
    );

    return (
        <Box sx={{display: 'flex', justifyContent: 'space-between'}}>
        <Box>
            <FormControlLabel
                label="Basic"
                control={
                    <Checkbox
                        checked={checked.length == 4 ? true:false}
                        indeterminate={checked.length !=4 && isAllchecked ? true : false}
                        onChange={handleChangeAll}
                    />
                }
            />
            {basic}
        </Box>                           
    </Box>

    )
}