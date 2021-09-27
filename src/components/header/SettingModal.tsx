import React from 'react';
import { Box, Typography, FormControl, Radio, RadioGroup, FormControlLabel } from '@material-ui/core';
import { ScrollDialog } from 'src/material-ui';
import useStyles from './HeaderStyles';

interface IProps{
    open: boolean,
    themeType: string,
    setOpen: Function,
    setThemeType: Function
}

const SettingModal = ({open, setOpen, themeType, setThemeType}:IProps) => {
    const classes = useStyles();
    const [size, setSize] = React.useState('medium');
    const [mode, setMode] = React.useState(themeType);

    const handleSizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSize(e.target.value)
    }

    const handleModeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMode(e.target.value)
    }

    const handleSubmit = () => {
        setThemeType(mode);
    }

    return(
        <ScrollDialog title="Settings" open={open} setOpen={setOpen} handleSubmit={handleSubmit}>
            <Box minWidth={450} px={2.5} pt={3} pb={.75}>
                <Box mb={2}>
                    <Typography className={classes.modalContentTitle}>Font size</Typography>
                    <Box className={classes.typeRadioWrap}>
                        <FormControl>
                            <RadioGroup name="type" value={size} onChange={handleSizeChange}>
                                <FormControlLabel value="small" control={<Radio />} label="Small" />
                                <FormControlLabel value="medium" control={<Radio />} label="Medium" />
                                <FormControlLabel value="large" control={<Radio />} label="Large" />
                            </RadioGroup>
                        </FormControl>
                    </Box>
                </Box>
                <Box>
                    <Typography className={classes.modalContentTitle}>Editor Mode</Typography>
                    <Box className={classes.typeRadioWrap}>
                        <FormControl>
                            <RadioGroup name="mode" value={mode} onChange={handleModeChange}>
                                <FormControlLabel value="green" control={<Radio />} label="Green Mode" />
                                <FormControlLabel value="light" control={<Radio />} label="Normal Mode" />
                                <FormControlLabel value="dark" control={<Radio />} label="Dark Mode" />
                            </RadioGroup>
                        </FormControl>
                    </Box>
                </Box>
            </Box>
        </ScrollDialog>
    )
}

export default SettingModal;