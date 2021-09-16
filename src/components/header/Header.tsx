import React from 'react';
import { AppBar, Toolbar, IconButton, Typography, Box, Button } from "@material-ui/core";
import useStyles from './HeaderStyles';
import ShortTextIcon from '@material-ui/icons/ShortText';
import PublishIcon from '@material-ui/icons/Publish';
import SettingsIcon from '@material-ui/icons/Settings';
import LiveHelpIcon from '@material-ui/icons/LiveHelp';
import LayersIcon from '@material-ui/icons/Layers';
import SelectLanguage from './SelectLanguage';


const Header = () => {
    const classes = useStyles();

    return(
        <AppBar className={classes.header} color="default" position="static">
            <Toolbar>
                <Box display="flex" alignItems="center">
                    <IconButton edge="start">
                        <ShortTextIcon color="primary" fontSize="large" />
                    </IconButton>
                    <SelectLanguage />
                    <Box ml={4}>
                        <Typography variant="body2">反对不正当竞争 推动高质量发展1.docx</Typography>
                    </Box>
                </Box>
                <Box display="flex" alignItems="center">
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
                    <Box pl={3.5} ml={3} className={classes.logoDivider}>
                        <img src="/assets/images/logo.png" />
                    </Box>
                </Box>
            </Toolbar>
        </AppBar>
    )
}

export default Header;