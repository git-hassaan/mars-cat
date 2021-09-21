import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button, LinearProgress, Switch } from "@material-ui/core";
import PublishIcon from '@material-ui/icons/Publish';
import SettingsIcon from '@material-ui/icons/Settings';
import LiveHelpIcon from '@material-ui/icons/LiveHelp';
import LayersIcon from '@material-ui/icons/Layers';
import SelectLanguage from './SelectLanguage';
import SelectDocument from './SelectDocument';
import useStyles from './HeaderStyles';

interface IProps{
    setThemeType: Function,
    themeType: boolean
}


const Header = ({setThemeType, themeType}:IProps) => {
    const classes = useStyles();

    const handleChange = (event:React.ChangeEvent<HTMLInputElement>) => {
        setThemeType(event.target.checked);
    };

    return(
        <AppBar className={classes.header} color="default" position="static">
            <Toolbar>
                <Box display="flex" alignItems="center">
                    <SelectDocument />
                    <SelectLanguage />
                    <Box ml={4}>
                        <Typography variant="body2">反对不正当竞争 推动高质量发展1.docx</Typography>
                    </Box>
                    <Box width={250} ml={8.5}>
                        <Typography variant="body2" className={classes.progressTextStyle}>Files: 20/100</Typography>
                        <LinearProgress color="secondary" variant="determinate" value={30} />
                    </Box>
                </Box>
                <Box display="flex" alignItems="center">
                    <Switch
                        checked={themeType}
                        onChange={handleChange}
                        name="checkedA"
                        inputProps={{ 'aria-label': 'secondary checkbox' }}
                    />
                    <Button color="inherit">
                        <PublishIcon color="action" fontSize="medium" />
                        <Box ml={.5} mr={1}>
                            <Typography variant="body2">Submit</Typography>
                        </Box>
                    </Button>
                    <Button color="inherit">
                        <SettingsIcon color="action" fontSize="medium" />
                        <Box ml={.5} mr={1}>
                            <Typography variant="body2">Settings</Typography>
                        </Box>
                    </Button>
                    <Button color="inherit">
                        <LayersIcon color="action" fontSize="medium" />
                        <Box ml={.5} mr={1}>
                            <Typography variant="body2">Shortcut</Typography>
                        </Box>
                    </Button>
                    <Button color="inherit">
                        <LiveHelpIcon color="action" fontSize="medium" />
                        <Box ml={.5} mr={1}>
                            <Typography variant="body2">Help Center</Typography>
                        </Box>
                    </Button>
                    <Box pl={3.5} ml={1.75} className={classes.logoDivider}>
                        <img src="/assets/images/logo.png" />
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    )
}

export default React.memo(Header);