import React from 'react';
import { Box, Typography, FormControl, Radio, RadioGroup, FormControlLabel } from '@material-ui/core';
import { ScrollDialog } from 'src/material-ui';
import useStyles, { PrettoSlider } from './HeaderStyles';

interface IProps {
    open: boolean,
    themeType: string,
    setOpen: Function,
    setThemeType: Function,
    appDispatch: Function
}

const SettingModal = ({ open, setOpen, themeType, setThemeType, appDispatch }: IProps) => {
    const classes = useStyles();
    const [size, setSize] = React.useState<number | number[]>(13);
    const [mode, setMode] = React.useState(themeType);

    const handleSizeChange = (e: React.ChangeEvent<{}>, newValue: number | number[]) => {
        setSize(newValue)
    }

    const handleModeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setMode(e.target.value)
        console.log(e.target.value)
    }

    const handleSubmit = () => {
        setThemeType(mode);
        appDispatch({
            type: 'SET_FONT_SIZE',
            payload: size
        })
    }

    return (
        <ScrollDialog title="Settings" open={open} setOpen={setOpen} handleSubmit={handleSubmit}>
            <Box minWidth={450} px={2.5} pt={3} pb={.75}>
                <Box maxWidth={250} mb={2}>
                    <Typography component={'span'} className={classes.modalContentTitle}>Font size</Typography>
                    <Box className={classes.typeRadioWrap}>
                        <PrettoSlider
                            value={size}
                            onChange={handleSizeChange}
                            valueLabelDisplay="auto"
                            aria-labelledby="range-slider"
                            max={36}
                            min={8}
                        />
                    </Box>
                </Box>
                <Box>
                    <Typography component={'span'} className={classes.modalContentTitle}>Editor Mode</Typography>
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