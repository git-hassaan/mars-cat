import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button, LinearProgress } from "@material-ui/core";
import * as Icons from 'src/material-ui';
import SelectLanguage from './SelectLanguage';
import SelectDocument from './SelectDocument';
import useStyles from './HeaderStyles';
import SettingModal from './SettingModal';
import ShortcutModal from './ShortcutModal';

interface IProps{
    setThemeType: Function,
    themeType: string,
    appDispatch: Function
}


const Header = ({setThemeType, themeType, appDispatch}:IProps) => {
    const classes = useStyles();
    const [openSetting, setOpenSetting] = React.useState(false);
    const [openShortcut, setOpenShortcut] = React.useState(false);

    return(
        <>
            <AppBar className={classes.header} color="default" position="static">
                <Toolbar>
                    <Box display="flex" alignItems="center">
                        <SelectDocument />
                        <SelectLanguage appDispatch={appDispatch}/>
                        <Box ml={4}>
                            <Typography variant="body2">反对不正当竞争 推动高质量发展1.docx</Typography>
                        </Box>
                        <Box width={250} ml={8.5}>
                            <Typography variant="body2" className={classes.progressTextStyle}>Files: 20/100</Typography>
                            <LinearProgress color="secondary" variant="determinate" value={30} />
                        </Box>
                    </Box>
                    <Box display="flex" alignItems="center">
                        <Button color="inherit">
                            <Icons.PublishIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography variant="body2">Submit</Typography>
                            </Box>
                        </Button>
                        <Button color="inherit" onClick={() => setOpenSetting(true)}>
                            <Icons.SettingsIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography variant="body2">Settings</Typography>
                            </Box>
                        </Button>
                        <Button color="inherit" onClick={() => setOpenShortcut(true)}>
                            <Icons.LayersIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography variant="body2">Shortcut</Typography>
                            </Box>
                        </Button>
                        <Button color="inherit">
                            <Icons.LiveHelpIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography variant="body2">Help Center</Typography>
                            </Box>
                        </Button>
                        <Box pl={3.5} ml={1.75} className={classes.logoDivider}>
                            <img src="/assets/images/logo.png" alt="MarsCat" />
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>
            <SettingModal appDispatch={appDispatch} setThemeType={setThemeType} themeType={themeType} setOpen={setOpenSetting} open={openSetting} />
            <ShortcutModal setOpen={setOpenShortcut} open={openShortcut} />
        </>
    )
}

export default React.memo(Header);