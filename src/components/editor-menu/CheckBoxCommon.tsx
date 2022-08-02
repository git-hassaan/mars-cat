import React from 'react';
import { Box, FormControlLabel, Checkbox } from '@material-ui/core';


export default function CheckBoxCommon() {

    const [checked, setChecked]:any = React.useState([]);
    const [isAllChecked, setIsAllChecked]:any = React.useState(0);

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
            <FormControlLabel
                label="Punctuation Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'punctuationMismatch') >= 0 ? true : false} onChange={punctuationMismatch} />}
            />
            <FormControlLabel
                label="Tag Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'tagMismatch')>=0 ?true:false} onChange={tagMismatch} />}
            />
            <FormControlLabel
                label="URL Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'urlMismatch')>=0 ?true:false} onChange={urlMismatch} />}
            />
            <FormControlLabel
                label="Camel Case Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'caseMismatch')>=0 ?true:false} onChange={caseMismatch} />}
            />

            <FormControlLabel
                label="All Uppercase Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'upperCase')>=0 ?true:false} onChange={upperCase} />}
            />
            <FormControlLabel
                label="Alphanumeric Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'alphanumeric')>=0 ?true:false} onChange={alphanumeric} />}
            />
            <FormControlLabel
                label="Numeric Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'numeric')>=0 ?true:false} onChange={numeric} />}
            />
            <FormControlLabel
                label="Variable/Placeholder Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'variable')>=0 ?true:false} onChange={variable} />}
            />

            <FormControlLabel
                label="Key Term Mismatch"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'keyTerm')>=0 ?true:false} onChange={keyTerm} />}
            />
            <FormControlLabel
                label="Spaces Check"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'spacesCheck')>=0 ?true:false} onChange={spacesCheck} />}
            />

            <FormControlLabel
                label="Repeated Words"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'repeatedWords')>=0 ?true:false} onChange={repeatedWords} />}
            />

            <FormControlLabel
                label="Forbidden Words"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'forbiddenWords')>=0 ?true:false} onChange={forbiddenWords} />}
            />
            <FormControlLabel
                label="Translation not Confirmed"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'notConfirmed')>=0 ?true:false} onChange={notConfirmed} />}
            />

            <FormControlLabel
                label="Unedited Fuzzy Match"
                control={<Checkbox checked={checked.findIndex((item:any) => item == 'fuzzyMatch')>=0 ?true:false} onChange={fuzzyMatch} />}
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
                        />
                    }
                />
                {common}
            </Box>                           
        </Box>
    )

}