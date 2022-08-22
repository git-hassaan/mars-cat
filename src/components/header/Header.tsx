import React from 'react';
import { AppBar, Toolbar, Typography, Box, Button, LinearProgress, 
 MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import SelectLanguage from './SelectLanguage';
import SelectDocument from './SelectDocument';
import useStyles from './HeaderStyles';
import SettingModal from './SettingModal';
import ShortcutModal from './ShortcutModal';
import { useQuery } from '@apollo/client';
 import PROJECT_DETAIL from 'src/helpers/queries/ProjectDetailsById';

interface IProps{
    setThemeType: Function,
    themeType: string,
    appDispatch: Function
}


const Header = ({setThemeType, themeType, appDispatch}:IProps) => {
    const classes = useStyles();
    const [openSetting, setOpenSetting] = React.useState(false);
    const [openShortcut, setOpenShortcut] = React.useState(false);

    const { data, loading, error } = useQuery(PROJECT_DETAIL("202208181660800028"));
    const currentStatus = 'Reviewed';

    const [open, setOpen] = React.useState(false);
    const anchorRef = React.useRef<HTMLButtonElement>(null);
  
    const handleToggle = () => {
      setOpen((prevOpen) => !prevOpen);
    };
  
    const handleClose = (event: React.MouseEvent<EventTarget>) => {
      if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
        return;
      }
  
      setOpen(false);
    };
  
    function handleListKeyDown(event: React.KeyboardEvent) {
      if (event.key === 'Tab') {
        event.preventDefault();
        setOpen(false);
      }
    }
  
    // return focus to the button when we transitioned from !open -> open
    const prevOpen = React.useRef(open);
    React.useEffect(() => {
      if (prevOpen.current === true && open === false) {
        anchorRef.current!.focus();
      }
  
      prevOpen.current = open;
    }, [open]);

    const status = [
        {
            name: 'Translated',
            value: 61,
            class: `${classes.translatedProgress}`
        },
        {
            name: 'Reviewed',
            value: 130,
            class: `${classes.reviewProgress} ${classes.root}`
        },
        {
            name: 'Approved',
            value: 180,
            class: `${classes.approvedProgess} ${classes.root}`
        },
    ];

    const showProgressBar = () => {
        
        let index = status.findIndex((x:any) => x.name === currentStatus);
        let segmentValue = status[index].value;
        let statusClass = status[index].class;
        let segmentPercentage = (segmentValue/273)*100;

        return <Box width={250} ml={8.5}>
        <Box className={classes.progressStatus}>
            <Typography variant="body2" className={classes.progressTextStyle}>{currentStatus}</Typography>
            <Typography variant="body2" className={classes.progressTextStyle}>{segmentValue}/273 Segments</Typography>
        </Box>
        
        <LinearProgress className={statusClass} color="primary" variant="determinate" value={segmentPercentage} />
    </Box>;
    };
     
    return(
        <>
            <AppBar className={classes.header} color="default" position="static">
                <Toolbar>
                    <Box display="flex" alignItems="center">
                        <SelectDocument />
                        <SelectLanguage 
                         appDispatch={appDispatch}
                         languageArray={data?.getProjectDetailById?.tl}
                        />
                        {/* <Box ml={4}>
                            <Typography variant="body2">反对不正当竞争 推动高质量发展1.docx</Typography>
                        </Box> */}

                        <Box ml={4}>
                            <Button
                            ref={anchorRef}
                            aria-controls={open ? 'menu-list-grow' : undefined}
                            aria-haspopup="true"
                            onClick={handleToggle}
                            >
                                {/* 反对不正当竞争 推动高质量发展1.docx */}
                                { error ? error?.message : data?.getProjectDetailById?.files[0]?.filename}
                            </Button>
                            <Popper className={classes.paper} open={open} anchorEl={anchorRef.current} role={undefined} transition disablePortal>
                            {({ TransitionProps, placement }) => (
                                <Grow
                                {...TransitionProps}
                                style={{ transformOrigin: placement === 'bottom' ? 'left top' : 'left bottom' }}
                                >
                                <Paper>
                                    <ClickAwayListener onClickAway={handleClose}>
                                    <MenuList autoFocusItem={open} id="menu-list-grow" onKeyDown={handleListKeyDown}>
                                        {data?.getProjectDetailById?.files && data?.getProjectDetailById?.files.map((item:any)=>
                                          <MenuItem className={classes.item} onClick={handleClose}>{item.filename}</MenuItem>
                                        )}
                                        {/* <MenuItem className={classes.item} onClick={handleClose}>Back to Task List</MenuItem>
                                        <MenuItem className={classes.item} onClick={handleClose}>反对不正当竞争 推动高质量发展2.docx</MenuItem>
                                        <MenuItem className={classes.item} onClick={handleClose}>反对不正当竞争 推动高质量发展3.docx</MenuItem> */}
                                    </MenuList>
                                    </ClickAwayListener>
                                </Paper>
                                </Grow>
                            )}
                            </Popper>
                        </Box>

                        {/* <Box width={250} ml={8.5}>
                            <Typography variant="body2" className={classes.progressTextStyle}>Files: 20/100</Typography>
                            <LinearProgress color="secondary" variant="determinate" value={30} />
                        </Box> */}

                        {showProgressBar()}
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