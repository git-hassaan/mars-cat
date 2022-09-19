import React, { useState, useRef, useEffect } from 'react';
import {
    AppBar, Toolbar, Typography, Box, Button, LinearProgress,
    MenuItem, Popper, Grow, Paper, ClickAwayListener, MenuList
} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import SelectLanguage from './SelectLanguage';
import SelectDocument from './SelectDocument';
import useStyles from './HeaderStyles';
import SettingModal from './SettingModal';
import ShortcutModal from './ShortcutModal';

import { IGetProjectDetailById } from 'src/interfaces';
import { useMutation } from '@apollo/client';
import FILE_SEGMENTS from 'src/helpers/mutations/getFileSegments';


interface IProps {
    setThemeType: Function,
    themeType: string,
    appDispatch: Function,
    headerData: IGetProjectDetailById,
}


const Header = ({ setThemeType, themeType, appDispatch, headerData }: IProps) => {

    const classes = useStyles();
    const [openSetting, setOpenSetting] = useState(false);
    const [openShortcut, setOpenShortcut] = useState(false);
    const data1: IGetProjectDetailById = headerData; //IGetProjectDetailById
    const [fileName, setFileName] = useState((data1?.files && data1?.files.length > 0) ? data1?.files[0]?.filename : '');
    let projectDetailById = data1?.id;
    let scrLang1 = data1?.sl?.code;
    let [file1, setFile1] = useState((data1?.files && data1?.files.length > 0) ? data1?.files[0] : null);
    const [GetFileSegments, { data }] = useMutation(FILE_SEGMENTS, { errorPolicy: 'all' }); // none

    const currentStatus = 'Reviewed';
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLButtonElement>(null);

    useEffect(() => {
        if (file1)
            getSegments(file1);
    }, []);



    // none all



    const getSegments = (file: any) => {
        // console.log('file -=-=>', file);
        if (file) {
            // console.log('id: ', file?.id, ' file1.url: ', file?.url, ' filename: ', file?.filename, ' projectDetailById: ', projectDetailById, 'scrLang', scrLang1)
            if (projectDetailById && file1?.id && file?.filename && file?.url && scrLang1) {
                GetFileSegments({ variables: { projectId: projectDetailById, fileId: file?.id, uri: file?.url, filename: file?.filename, srcLang: scrLang1 } });
            }
        }
    }

    const handleToggle = () => {
        setOpen((prevOpen) => !prevOpen);
    };

    const handleClose = (event: React.MouseEvent<EventTarget>) => {
        if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
            return;
        }

        setOpen(false);
    };

    const handleCloseFile = (event: React.MouseEvent<EventTarget>, name: string, item: any) => {
        if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
            return;
        }
        setOpen(false);
        setFileName(name);
        setFile1(item);
        getSegments(item);
    };

    const handleListKeyDown = (event: React.KeyboardEvent) => {
        if (event.key === 'Tab') {
            event.preventDefault();
            setOpen(false);
        }
    }

    // return focus to the button when we transitioned from !open -> open
    const prevOpen = useRef(open);
    useEffect(() => {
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
        let index = status.findIndex((x: any) => x.name === currentStatus);
        let segmentValue = status[index].value;
        let statusClass = status[index].class;
        let segmentPercentage = (segmentValue / 273) * 100;

        return <Box width={250} ml={8.5}>
            <Box className={classes.progressStatus}>
                <Typography component={'span'} variant="body2"
                    className={classes.progressTextStyle}>{currentStatus}</Typography>
                <Typography component={'span'} variant="body2"
                    className={classes.progressTextStyle}>{segmentValue}/273 Segments</Typography>
            </Box>

            <LinearProgress className={statusClass} color="primary" variant="determinate" value={segmentPercentage} />
        </Box>;
    };

    try {

        return (
            <>
                <AppBar className={classes.header} color="default" position="static">
                    <Toolbar>
                        <Box display="flex" alignItems="center">
                            <SelectDocument />

                            <SelectLanguage
                                appDispatch={appDispatch}
                                languageArray={data1?.tl}
                                data1={data}
                                fileName={fileName}
                            />

                            {/* <Box ml={4}>
                            <Typography  component={'span'} variant="body2">反对不正当竞争 推动高质量发展1.docx</Typography>
                        </Box> */}

                            <Box ml={4}>
                                <Button
                                    ref={anchorRef}
                                    aria-controls={open ? 'menu-list-grow' : undefined}
                                    aria-haspopup="true"
                                    onClick={handleToggle}
                                >
                                    {fileName}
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

                                                        {(data1?.files && data1?.files?.length > 0) ? data1?.files.map((item: any, index: number) =>
                                                            <MenuItem key={index} className={classes.item} onClick={(e) => handleCloseFile(e, item?.filename, item)}>{item?.filename}</MenuItem>
                                                        ) : <div></div>}
                                                    </MenuList>
                                                </ClickAwayListener>
                                            </Paper>
                                        </Grow>
                                    )}
                                </Popper>
                            </Box>

                            {/* <Box width={250} ml={8.5}>
                            <Typography  component={'span'} variant="body2" className={classes.progressTextStyle}>Files: 20/100</Typography>
                            <LinearProgress color="secondary" variant="determinate" value={30} />
                        </Box> */}

                            {showProgressBar()}
                        </Box>

                        <Box display="flex" alignItems="center">
                            <Button color="inherit">
                                <Icons.PublishIcon color="action" fontSize="medium" />
                                <Box ml={.5} mr={1}>
                                    <Typography component={'span'} variant="body2">Submit</Typography>
                                </Box>
                            </Button>
                            <Button color="inherit" onClick={() => setOpenSetting(true)}>
                                <Icons.SettingsIcon color="action" fontSize="medium" />
                                <Box ml={.5} mr={1}>
                                    <Typography component={'span'} variant="body2">Settings</Typography>
                                </Box>
                            </Button>
                            <Button color="inherit" onClick={() => setOpenShortcut(true)}>
                                <Icons.LayersIcon color="action" fontSize="medium" />
                                <Box ml={.5} mr={1}>
                                    <Typography component={'span'} variant="body2">Shortcut</Typography>
                                </Box>
                            </Button>
                            <Button color="inherit">
                                <Icons.LiveHelpIcon color="action" fontSize="medium" />
                                <Box ml={.5} mr={1}>
                                    <Typography component={'span'} variant="body2">Help Center</Typography>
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


    } catch (error) {

        console.log('Header error ==> \n ', error);

        return <div>
            <h1 style={{ color: 'red' }} >Error</h1>
        </div>


    }



}

export default React.memo(Header);