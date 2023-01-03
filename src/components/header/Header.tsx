import React, { useState, useRef, useEffect } from 'react';
import {
    AppBar, Toolbar, Typography, Box, Button, LinearProgress,
} from "@material-ui/core";
import * as Icons from 'src/material-ui';

import { Trans, useTranslation } from 'react-i18next';

import SelectLanguage from './SelectLanguage';
import SelectDocument from './SelectDocument';
import useStyles from './HeaderStyles';
import SettingModal from './SettingModal';
import ShortcutModal from './ShortcutModal';

import { IGetProjectDetailById } from 'src/interfaces';
import { useLazyQuery } from '@apollo/client';
import GET_FILESEGMENTS_BY_LANGUAGE from 'src/helpers/queries/GetFileSegBySrcLang';

// import GET_FILE_PROGRESS from 'src/helpers/queries/GetFileProgress';


interface IProps {
    setThemeType: Function,
    themeType: string,
    appDispatch: Function,
    headerData: IGetProjectDetailById,
    projectId: string
    currentPage: number,
    userType: any,
}


const Header = ({ setThemeType, themeType, appDispatch, headerData, projectId, currentPage, userType }: IProps) => {
    const classes = useStyles();
    const { t } = useTranslation();
    const [openSetting, setOpenSetting] = useState(false);
    const [openShortcut, setOpenShortcut] = useState(false);
    const [fileName, setFileName] = useState((headerData?.files && headerData?.files.length > 0) ? headerData?.files[0]?.filename : '');
    let [targetLang, setTargetLang] = useState(headerData?.tl[0]?.code);
    // let [file1, setFile1] = useState((headerData?.files && headerData?.files.length > 0) ? headerData?.files[0] : null);
    let [fileId, setFileId] = useState(headerData?.files[0]?.id);
    // console.log(fileId, ' fileId : projectId ', projectId, ' targetLang; ', targetLang);
    const [GetFileSegmentsByLanguage, { data, error }] = useLazyQuery(GET_FILESEGMENTS_BY_LANGUAGE); // none
    useEffect(() => {
        //fileId, projectId, targetLang, currentPage
        if (fileId && targetLang)
            GetFileSegmentsByLanguage({
                variables: {
                    fileId: fileId,
                    projectId: projectId,
                    tl: targetLang,
                    currentPage: currentPage
                }
            })
    }, [currentPage]);

    const currentStatus = userType?.translate ? t('common.translated') : t('common.reviewed');
    const [open, setOpen] = useState(false);
    const anchorRef = useRef<HTMLButtonElement>(null); // currentPage
    const handleToggle = () => {
        setOpen((prevOpen) => !prevOpen);
    };
    const handleCloseFile = (event: React.MouseEvent<EventTarget>, name: string, item: any) => {
        if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
            return;
        }
        setFileName(name);
        setFileId(item.id);

    };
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
            name: t('common.translated'),
            value: data?.getFileProgress?.totalTranslated,
            class: `${classes.translatedProgress}`
        },
        {
            name: t('common.reviewed'),
            value: data?.getFileProgress?.totalReviewed,
            class: `${classes.reviewProgress} ${classes.root}`
        },
        {
            name: t('filters.approved'),
            value: 180,
            class: `${classes.approvedProgess} ${classes.root}`
        },
    ];

    const showProgressBar = () => {
        let index = status.findIndex((x: any) => x.name === currentStatus);
        let segmentValue = status[index].value;
        let statusClass = status[index].class;
        if (data && data?.getFileProgress) {
            let segmentPercentage = userType?.translate ? data.getFileProgress?.percentTranslated : data.getFileProgress?.percentReviewed;
            //  console.log('convertdata ===> ', JSON.stringify(data.getFileProgress, null, 4));
            // console.log('convertdata ===> ', data.getFileProgress);
            return <Box width={250} ml={8.5}>
                <Box className={classes.progressStatus}>
                    <Typography component={'span'} variant="body2"
                        className={classes.progressTextStyle}>{currentStatus}</Typography>
                    <Typography component={'span'} variant="body2"
                        className={classes.progressTextStyle}>{segmentValue}/{data?.getFileProgress?.totalSegments} {t('common.segments')}</Typography>
                </Box>
                {segmentPercentage &&
                    <LinearProgress className={statusClass} color="primary" variant="determinate" value={segmentPercentage} />
                }

            </Box>;

        } else {
            return <Box width={250} ml={8.5}>
                <Box className={classes.progressStatus}>
                    <Typography component={'span'} variant="body2"
                        className={classes.progressTextStyle}>{currentStatus}</Typography>
                </Box>
            </Box>;

        }

    };


    if (error) {
        //  console.log('Header error ==> \n ', error);

        return <div>
            <h1 style={{ color: 'red' }} >{t('common.error')} {error?.message}</h1>
        </div>
    }

    return (
        <>
            <AppBar className={classes.header} color="default" position="static">
                <Toolbar>
                    <Box display="flex" alignItems="center">
                        <SelectDocument
                            data={headerData?.files}
                            chooseFile={handleCloseFile}
                        />

                        <SelectLanguage
                            appDispatch={appDispatch}
                            languageArray={headerData?.tl}
                            data1={data}
                            fileName={fileName}
                            setTargetLang={setTargetLang}
                        />

                        <Box ml={4}>
                            <Button
                                ref={anchorRef}
                                aria-controls={open ? 'menu-list-grow' : undefined}
                                aria-haspopup="true"
                                onClick={handleToggle}
                            >
                                {fileName}
                            </Button>

                        </Box>
                        {showProgressBar()}
                    </Box>

                    <Box display="flex" alignItems="center">
                        <Button color="inherit">
                            <Icons.PublishIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography component={'span'} variant="body2"><Trans i18nKey="header.submit" /></Typography>
                            </Box>
                        </Button>
                        <Button color="inherit" onClick={() => setOpenSetting(true)}>
                            <Icons.SettingsIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography component={'span'} variant="body2">{t('header.settings')}</Typography>
                            </Box>
                        </Button>
                        <Button color="inherit" onClick={() => setOpenShortcut(true)}>
                            <Icons.LayersIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography component={'span'} variant="body2">{t('header.shortcut')}</Typography>
                            </Box>
                        </Button>
                        <Button color="inherit">
                            <Icons.LiveHelpIcon color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography component={'span'} variant="body2">{t('header.helpCenter')}</Typography>
                            </Box>
                        </Button>

                        <Button color="inherit"
                            onClick={() => {
                                const token = localStorage.getItem('access_token');
                                localStorage.removeItem('access_token');
                                let logoutUrl: any = process.env?.REACT_APP_SSO_LOGOUT_URL;
                                window.location.href = logoutUrl + token;
                            }}>
                            <Icons.SupervisedUserCircle color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography component={'span'} variant="body2">{t('header.logout')}</Typography>
                            </Box>
                        </Button>
                        <Box pl={3.5} ml={1.75} className={classes.logoDivider}>
                            <img src="/assets/images/logo.png" alt="MarsCat" />
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>
            <SettingModal
                appDispatch={appDispatch}
                setThemeType={setThemeType}
                themeType={themeType}
                setOpen={setOpenSetting}
                open={openSetting}
            />
            <ShortcutModal
                setOpen={setOpenShortcut}
                open={openShortcut}
            />
        </>
    )



}

export default React.memo(Header);