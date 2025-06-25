import React, { useState, useRef, useEffect, MouseEvent } from 'react';
import {
    AppBar, Toolbar, Typography, Box, Button, LinearProgress, Fade, MenuItem, Menu, IconButton, Snackbar, Tooltip,
} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import { useTranslation } from 'react-i18next';
import SelectLanguage from './SelectLanguage';
import SelectDocument from './SelectDocument';
import useStyles from './HeaderStyles';
import SettingModal from './SettingModal';
import ShortcutModal from './ShortcutModal';
import { IGetProjectDetailById } from 'src/interfaces';
import { useLazyQuery, useMutation } from '@apollo/client';
import GET_FILESEGMENTS_BY_LANGUAGE from 'src/helpers/queries/GetFileSegBySrcLang';
// import AppReducer, { initialState } from "../../AppReducer";
import { useNavigate } from 'react-router-dom';
import GET_CURRENT_USER_DETAILS from "src/helpers/queries/GetCurrentUserDetails";
import RefreshIcon from '@material-ui/icons/Refresh';
import SUBMIT from 'src/helpers/mutations/submit';
import { Alert } from '@material-ui/lab';
// import PROJECT_DETAIL from 'src/helpers/queries/ProjectDetailsById';
import ExitToAppIcon from '@material-ui/icons/ExitToApp';
import logout from 'src/helpers/custom-hooks/Logout';
import LOGOUT from 'src/helpers/mutations/logout';
import SubmitModal from './SubmitModal';
// import { handleErrors } from 'src/helpers/errorHandler';
import CustomSnackbar from '../custom-snackbar/CustomSnackbar';
import useErrorHandler from 'src/helpers/custom-hooks/UseErrorHandler';
import { withStyles, Theme } from "@material-ui/core/styles";
import { getCookie } from 'src/helpers/custom-hooks/GetCookie';

interface IProps {
    setThemeType: Function,
    themeType: string,
    appDispatch: Function,
    appState: any,
    headerData: IGetProjectDetailById,
    projectId: string
    currentPage: number,
    rowsPerPage: any,
    verify: any,
    searchedId: any,
    GetFileProgress: any,
    progressData: any,
    setRecallTM: any
}

const Header = ({ GetFileProgress, progressData, setThemeType, themeType, appDispatch, appState, headerData, projectId, currentPage,
    rowsPerPage, verify, searchedId, setRecallTM }: IProps) => {

    const classes = useStyles();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [anchorElMenu, setAnchorElMenu] = useState<null | HTMLElement>(null);

    const [anchorElButton, setAnchorElButton] = useState<null | HTMLElement>(null);


    const [anchorElLogout, setAnchorElLogout] = useState<null | HTMLElement>(null);
    const [isSelectDoc, setIsSelectDoc] = useState(false);
    const [isSetLang, setIsSetLang] = useState(false);
    const [logoutLoading, setLogoutLoading] = useState(false);
    const { t } = useTranslation();

    const [openSetting, setOpenSetting] = useState(false);
    const [openShortcut, setOpenShortcut] = useState(false);
    const [open, setOpen] = useState(false);
    const [fileName, setFileName] = useState((headerData?.files && headerData?.files.length > 0) ? headerData?.files[0]?.filename : '');
    const [toggleProgress, setToggleProgress] = useState(false);
    const [submitAlert, setSubmitAlert] = useState(false);
    const [showSubmitError, setShowSubmitError] = useState(false);
    const [showSubmitSuccess, setShowSubmitSuccess] = useState(false);
    const [submittionConfirmed, setSubmittionConfirmed] = useState(false);
    const [forceSubmit, setForceSubmit] = useState(false);
    const [openSubmit, setOpenSubmit] = useState(false);

    const {
        gqlError,
        gqlErrorSnackBar,
        handleErrorSnackBarClose,
        handleError,
    } = useErrorHandler();

    const navigate = useNavigate();

    const [getCurrentUserDetails, { data: userData, error: userError }] = useLazyQuery(
        GET_CURRENT_USER_DETAILS
    );

    // const [GetProjectDetailById, { data: projectSettingsData, error: peojectSettingsError }] = useLazyQuery(
    //     PROJECT_DETAIL,
    // );

    const [logoutMutation, { loading }] = useMutation(LOGOUT, {
        errorPolicy: 'all',
        variables: {
            token: getCookie('access_token')
        },
        onCompleted: (data: any) => {
            if (data) {
                logout();
            }
        }, onError: (error: any) => {

            setLogoutLoading(false);
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };

    const urlLangVal = getQueryParam('tl');

    const startVal = getQueryParam('start');

    const endVal = getQueryParam('end');

    const roVal = getQueryParam('ro');

    let type = getQueryParam('type');

    {/* For sending start and end URL params to SUBMIT Query*/ }

    let startParam: any = null;
    let endParam: any = null;

    if (typeof startVal != "undefined" && startVal) {
        startParam = parseInt(startVal);
    }
    if (typeof endVal != "undefined" && endVal) {
        endParam = parseInt(endVal);
    }

    const [submit, { data: submitData, loading: loadingSubmit }] = useMutation(SUBMIT, {
        errorPolicy: 'all',
        variables: {
            data: {
                projectId: headerData?.id,
                fileId: "" + appState.selectedFile.id,
                tl: appState.selectedLanguage,
                service: appState.selectedService.code,
                submittionConfirmed: submittionConfirmed,
                start: startParam,
                end: endParam,
                forceSubmit: forceSubmit
            }
        },
        onCompleted: (data: any) => {
            if (data.submit.error !== "") {
                if (data.submit.code === 2) {
                    setOpenSubmit(true);
                    setShowSubmitError(data.submit.error);
                } else {
                    setShowSubmitError(data.submit.error);
                    setSubmitAlert(true);
                }
            } else {
                if (submittionConfirmed == false) {
                    setSubmittionConfirmed(true);
                    submit();
                } else {
                    setSubmittionConfirmed(false);
                    setShowSubmitSuccess(true);
                    window.location.reload();
                }
                setForceSubmit(false);
            }

        }, onError: (error: any) => {
            appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });

            {/* To handle GraphQl errors in SnackBar */ }
            handleError(error);
        }
    });

    const [GetFileSegmentsByLanguage, { data, error }] = useLazyQuery(GET_FILESEGMENTS_BY_LANGUAGE, {
        fetchPolicy: 'no-cache',
        onCompleted: (result) => {

            if (result?.getFileSegmentsByLanguage?.segments) {
                setTimeout(() => {
                    appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
                }, 1000);
            }
        },
    });

    useEffect(() => {
        let themeValues: any = localStorage.getItem('themeValues');
        if (themeValues) {
            themeValues = JSON.parse(themeValues);
            const size = themeValues.size
            const panelSize = themeValues.panelSize
            setTimeout(() => {
                appDispatch({
                    type: 'SET_FONT_SIZE',
                    payload: { size, panelSize }
                })
            }, 1000);
        } else {
            localStorage.setItem('themeValues', JSON.stringify({ size: 14, panelSize: 14, mode: themeType, }));
        }
    }, [appState.data]);

    useEffect(() => {
        if (role === "translator" || role === "PM") {
            localStorage.setItem("role", role);
            setCurrentRole(role);
        }
        else {
            let prevRole = localStorage.getItem("role")
            setCurrentRole(prevRole);
        }
        if (urlFileVal) {
            setFileId(+urlFileVal);
        }

        getCurrentUserDetails({
            context: {
                headers: {
                    'Content-Type': 'application/json',
                    // "authorization": 'Bearer ' + localStorage.getItem('access_token')
                    "authorization": 'Bearer ' + getCookie('access_token')
                }
            }
        });

        const handleClick = () => {
            const body = document.body;
            if (body.classList.contains("open")) {
                body.classList.remove("fixed-position", "open");
            }
        };

        document.body.addEventListener("click", handleClick);

        // Cleanup event listener on component unmount or effect re-run
        return () => {
            document.body.removeEventListener("click", handleClick);
        };

        // document.body.addEventListener("click", () => {
        //     if (document.body.classList.contains("open")) {
        //         document.body.classList.remove("fixed-position");
        //         document.body.classList.remove("open");
        //     }
        // });

    }, []);

    useEffect(() => {
        if (!openSetting || !openShortcut || !anchorEl || !isSelectDoc || !isSetLang || !anchorElLogout || !anchorElMenu) {
            setTimeout(function () {
                document.body.removeAttribute("style");
                document.body.classList.remove("fixed-position");
                document.body.classList.remove("open")
            }, 1);
        }
        if (openSetting || openShortcut || anchorEl || isSelectDoc || isSetLang || anchorElLogout || anchorElMenu) {
            setTimeout(function () {
                document.body.removeAttribute("style");
                document.body.classList.add("fixed-position");
                document.body.classList.add("open")
            }, 1);
        }
    }, [openSetting, openShortcut, anchorEl, isSelectDoc, isSetLang, anchorElLogout, anchorElMenu]);

    const urlFileVal: any = getQueryParam('fileId');

    // If query param exists, find the matching file; otherwise, fall back to the first file.
    let [fileId, setFileId] = useState(() => {
        const initialFile = urlFileVal
            ? headerData?.files.find((file: any) => file.id === +urlFileVal)
            : headerData?.files[0];  // Default to first file if no query param or match
        return initialFile?.id;
    });
    const [fileLangs, setFileLangs] = useState(() => {
        const initialFile = urlFileVal
            ? headerData?.files.find((file: any) => file.id === +urlFileVal)
            : headerData?.files[0];  // Default to first file if no query param or match
        return initialFile?.tlsArr;
    });

    let langVal = headerData?.tl.find((item: any) => item.code == urlLangVal);
    if (!langVal || typeof langVal == "undefined") {
        langVal = headerData?.tl[0];
    }

    let role: any = getQueryParam('role');

    const [currentRole, setCurrentRole]: any = useState(role);

    const [targetLang, setTargetLang] = useState(langVal?.code);

    const [jobId, setJobId] = useState(getQueryParam("jobId") || "");


    //  useEffect(() => {
    // if (role === "translator" || role === "PM") {
    //     localStorage.setItem("role", role);
    //     setCurrentRole(role);
    // }
    // else {
    //     let prevRole = localStorage.getItem("role")
    //     setCurrentRole(prevRole);
    // }
    // }, []);

    // useEffect(() => {
    // if (urlFileVal) {
    //     setFileId(+urlFileVal);
    // }

    // getCurrentUserDetails({
    //     context: {
    //         headers: {
    //             'Content-Type': 'application/json',
    //             "authorization": 'Bearer ' + localStorage.getItem('access_token')
    //         }
    //     }
    // });

    // let start = null;
    // let end = null;


    // if (typeof startVal != "undefined" && startVal) {
    //     start = parseInt(startVal);
    // }
    // if (typeof endVal != "undefined" && endVal) {
    //     end = parseInt(endVal);
    // }

    // GetProjectDetailById({
    //     variables: {
    //         id: headerData?.id,
    //         readonly: roVal == "1" ? 1 : 0,
    //         role: role,
    //         fileId: fileId + "",
    //         tl: urlLangVal ? urlLangVal : "",
    //         service: type?.toLowerCase(),
    //         start: start,
    //         end: end
    //     }
    // });
    // }, []);

    useEffect(() => {
        if ((headerData?.files && headerData?.files.length > 0)) {
            setFileName(headerData?.files.find((it: any) => it.id == fileId)?.filename);

            appDispatch({ type: "SELECTED_FILE", payload: headerData?.files.find((it: any) => it.id == fileId) });
        }
        if (headerData?.settings) {
            appDispatch({ type: "SET_PROJECT_SETTINGS", payload: headerData?.settings });
        }

    }, [headerData, fileId]);

    useEffect(() => {
        appDispatch({ type: "SET_CURRENT_USER", payload: userData?.getCurrentUserDetails });
    }, [userData]);

    useEffect(() => {
        if (fileId && targetLang) {
            if (appState.searchFilters?.queryExecute) {
                // appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
                if (typeof targetLang !== "undefined") {
                    const rightLang = ['arc', 'dv', 'fa', 'ha', 'he', 'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar'];
                    const lang = targetLang?.split("-");
                    const direction = rightLang.find((item: any) => item === lang[0]) ? "rtl" : "ltr";
                    localStorage.setItem('language', direction);
                }

                let start = null;
                let end = null;


                if (typeof startVal != "undefined" && startVal) {
                    start = parseInt(startVal);
                }
                if (typeof endVal != "undefined" && endVal) {
                    end = parseInt(endVal);
                }

                if (!appState.updatedSegment?.id) {
                    appDispatch({
                        type: 'EMPTY_DATA'
                    })
                }

                GetFileSegmentsByLanguage({
                    variables: {
                        id: searchedId || 0,
                        fileId: fileId,
                        projectId: projectId,
                        tl: targetLang,
                        perPage: rowsPerPage,
                        currentPage: searchedId ? 1 : (currentPage == 0 ? 1 : currentPage),
                        source: escapeRealTags(appState.searchFilters?.source),
                        target: escapeRealTags(appState.searchFilters?.target),
                        caseSensitive: appState.searchFilters?.case,
                        segmentFilters: appState.segmentFilters,
                        start: start,
                        end: end,
                        key: parseFloat(getQueryParam('segId') as string) || null
                    }
                })
            }
        }
    }, [fileId, rowsPerPage, currentPage, targetLang, appState.searchFilters, appState.searchFilters?.queryExecute, verify, searchedId]);

    useEffect(() => {
        let isMounted = true; // Flag to track if the component is still mounted

        const fetchFileProgress = async () => {
            if (fileId && targetLang) {
                let start = null;
                let end = null;

                if (typeof startVal !== "undefined" && startVal) {
                    start = parseInt(startVal);
                }
                if (typeof endVal !== "undefined" && endVal) {
                    end = parseInt(endVal);
                }

                await GetFileProgress({
                    variables: {
                        projectId: projectId,
                        fileId: fileId,
                        tl: targetLang,
                        start: start,
                        end: end,
                        fromEditor: 1,
                        state: appState.selectedService.code === "translation" || appState.mtpeService ? 'translated' : 'reviewed',
                        jobId: getQueryParam('jobId') ? parseInt(getQueryParam('jobId') + "") : null
                    }
                });
            }

            if (isMounted) {
                setToggleProgress(prevToggle => !prevToggle);
            }
        };

        fetchFileProgress();

        const interval = setInterval(() => {
            if (isMounted) {
                fetchFileProgress();
            }
        }, 10000);

        return () => {
            isMounted = false;
            clearInterval(interval);
        };
    }, [fileId, targetLang, startVal, endVal, projectId, appState.selectedService.code]);

    {/* submit modal useEffect */ }

    useEffect(() => {
        if (!openSubmit && forceSubmit) {
            submit();
        }
    }, [openSubmit])

    const escapeRealTags = (text: string) =>
        text.replace(/<\/?[\w\s]+>/g, (match) =>
            match.replace('<', '&lt;').replace('>', '&gt;')
        );

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const handleClickMenu = (event: React.MouseEvent<HTMLElement>) => {
        setOpen(true);
        setAnchorElMenu(event.currentTarget);
        setIsSelectDoc(true);
    };

    const handleCloseMenu = () => {
        setOpen(false);
        setAnchorElMenu(null);
        setAnchorElButton(null);
        setIsSelectDoc(false);
    };

    const handleClickLogout = (event: MouseEvent<HTMLElement>) => {
        setAnchorElLogout(event.currentTarget);
    };

    const handleCloseLogout = () => {
        setAnchorElLogout(null);
    };

    const urlServiceVal = getQueryParam('type');

    // const startVal = getQueryParam('start');
    // const endVal = getQueryParam('end');

    let serviceVal = headerData?.services.find((item: any) => item.name.toLowerCase() == urlServiceVal);
    if (!serviceVal || typeof serviceVal == "undefined") {
        serviceVal = headerData?.services[0];
    }

    const [service, setService] = useState(serviceVal);
    const currentStatus = (appState.selectedService.code === "translation" || appState.mtpeService) ? t('common.translated') : t('common.reviewed');
    const anchorRef = useRef<HTMLButtonElement>(null); // currentPage
    const handleToggle = () => {
        setOpen((prevOpen: any) => !prevOpen);
    };

    const handleCloseFile = (event: React.MouseEvent<EventTarget>, name: string, item: any) => {
        if (anchorRef.current && anchorRef.current.contains(event.target as HTMLElement)) {
            return;
        }
        const jobId: any = getQueryParam("jobId");

        setFileName(name);
        setFileId(item.id);
        setFileLangs(item?.tlsArr);
        setJobId(jobId);


        // Check if the current fileName has changed
        if (fileName !== name) {
            // If the current `tl` value is present in the `tls` array of the new file
            if (item.tls.includes(langVal.code)) {
                setTargetLang(langVal?.code)
                // No need to update `tl`, keep the current value
                navigate(`/home?projectId=${projectId}&tl=${langVal.code}&type=${urlServiceVal}&fileId=${item.id}&role=${currentRole}&jobId=${jobId}`);
            } else {
                setTargetLang(item.tls[0])
                // `tl` not present in the `tls` array, so update `tl` to the first element of `tls`
                navigate(`/home?projectId=${projectId}&tl=${item.tls[0]}&type=${urlServiceVal}&fileId=${item.id}&role=${currentRole}&jobId=${jobId}`);
            }
        } else {
            setTargetLang(langVal?.code)
            // Default case with &start and &end in the URL
            navigate(`/home?projectId=${projectId}&tl=${langVal.code}&type=${urlServiceVal}&fileId=${item.id}&role=${currentRole}&jobId=${jobId}&start=${startVal}&end=${endVal}`);
        }
    };

    const [firstTimeLoad, setFirstTimeLoad] = useState(false);

    let startV = 0;
    let endV = 0;

    if (typeof startVal != "undefined" && startVal) {
        startV = parseInt(startVal);
    }
    if (typeof endVal != "undefined" && endVal) {
        endV = parseInt(endVal);
    }

    useEffect(() => {
        appDispatch({ type: "SELECTED_SERVICE", payload: service, pagination: null });
        if (!firstTimeLoad) {
            setFirstTimeLoad(true);
        } else {
            if (startVal && endVal) {
                navigate(`/home?projectId=${projectId}&tl=${langVal.code}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}&start=${startV}&end=${endV}`);
            } else {
                navigate(`/home?projectId=${projectId}&tl=${langVal.code}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}`);
            }
        }
    }, [service, currentRole]);

    useEffect(() => {
        appDispatch({ type: "SELECTED_LANGUAGE", payload: targetLang, pagination: null });
        if (!firstTimeLoad) {
            setFirstTimeLoad(true);
        } else {
            if (startVal && endVal) {
                navigate(`/home?projectId=${projectId}&tl=${targetLang}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}&start=${startV}&end=${endV}`);
            } else {
                navigate(`/home?projectId=${projectId}&tl=${targetLang}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}`);
            }
        }
    }, [targetLang, currentRole]);


    useEffect(() => {
        if (!firstTimeLoad) {
            setFirstTimeLoad(true);
        } else {
            const jobIdParam = currentRole !== "PM" ? `&jobId=${jobId}` : "";

            if (startVal && endVal) {
                navigate(`/home?projectId=${projectId}&tl=${targetLang}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}${jobIdParam}&start=${startV}&end=${endV}&ro=${(roVal == "1") ? 1 : 0}`);
            } else {
                navigate(`/home?projectId=${projectId}&tl=${targetLang}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}${jobIdParam}&ro=${(roVal == "1") ? 1 : 0}`);
            }
        }
    }, [roVal, jobId]);

    useEffect(() => {
        if (!firstTimeLoad) {
            setFirstTimeLoad(true);
        } else {
            if (startVal && endVal) {
                navigate(`/home?projectId=${projectId}&tl=${targetLang}&type=${service.name.toLowerCase()}&fileId=${fileId}&role=${currentRole}&start=${parseInt(startVal)}&end=${parseInt(endVal)}`);
            }
        }
    }, [startVal, endVal]);

    const selectService = (val: any) => {
        setService(val);
        // setTargetLang(val?.code);
        handleClose();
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
            name: t('common.translated'),
            value: progressData?.getFileProgress?.totalTranslated,
            class: `${classes.translatedProgress}`
        },
        {
            name: t('common.reviewed'),
            value: progressData?.getFileProgress?.totalReviewed,
            class: `${classes.reviewProgress} ${classes.root}`
        },
        {
            name: t('filters.approved'),
            value: 180,
            class: `${classes.approvedProgess} ${classes.root}`
        },
    ];

    // useEffect(() => {
    //     if (appState.data.length > 0) {
    //         setTimeout(() => {
    //             appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: false });
    //         }, 6500)
    //     }
    // }, [appState.data]);

    const showProgressBar = () => {
        let index = status.findIndex((x: any) => x.name === currentStatus);
        let segmentValue = status[index].value;
        let statusClass = status[index].class;
        if (progressData) {
            let segmentPercentage = (appState.selectedService.code === "translation" || appState.mtpeService) ? progressData.getFileProgress?.percentTranslated : progressData.getFileProgress?.percentReviewed;

            return <Box className={classes.progressBarStyles}>
                <Box className={classes.progressStatus}>
                    <Typography component={'span'} variant="body2"
                        className={classes.progressTextStyle}>{currentStatus}</Typography>
                    <Typography component={'span'} variant="body2"
                        className={classes.progressTextStyle}>
                        <IconButton onClick={() => setToggleProgress(!toggleProgress)} className={classes.refreshBtn}>
                            <RefreshIcon className={classes.refreshIcon} />
                        </IconButton>{segmentValue}/{progressData?.getFileProgress?.totalSegments} {t('common.segments')}
                    </Typography>
                </Box>
                {segmentPercentage ?
                    <LinearProgress className={statusClass} color="primary" variant="determinate" value={segmentPercentage} />
                    : segmentPercentage === 0 ?
                        < LinearProgress className={statusClass} color="primary" variant="determinate" value={segmentPercentage} />
                        : ''
                }
                {progressData?.getFileProgress?.totalSegments < progressData?.getFileProgress?.totalSegmentsOriginal &&
                    <Box className={classes.loadingProgressStatus}>
                        <Typography component={'span'} variant="body2"
                            className={classes.loadingStyle}>Loading Segments...</Typography>
                        <Typography component={'span'} variant="body2"
                            className={classes.loadingSegStyle}>
                            {progressData?.getFileProgress?.totalSegments}/{progressData?.getFileProgress?.totalSegmentsOriginal}
                        </Typography>
                    </Box>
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
        return <div>
            <h1 style={{ color: 'red' }} >{t('common.error')} {error?.message}</h1>
        </div>
    }

    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: "#494949",
            border: "1px solid #E0E0E0",
            fontSize: 12,
            margin: "2px 0",
        },
    }))(Tooltip);

    const handleSnackBarClose = (event?: React.SyntheticEvent, reason?: string) => {
        if (reason === 'clickaway') {
            return;
        }
        setSubmitAlert(false);
        setShowSubmitSuccess(false);
    };

    return (
        <>
            <AppBar className={classes.header} color="default" position="static">
                <Toolbar>
                    <Box display="flex" alignItems="center">
                        <SelectDocument
                            data={headerData?.files}
                            chooseFile={handleCloseFile}
                            setIsSelectDoc={setIsSelectDoc}
                            role={currentRole}
                            anchorElMenu={anchorElMenu}
                            anchorElButton={anchorElButton}
                            open={open}
                            handleClickMenu={handleClickMenu}
                            handleCloseMenu={handleCloseMenu}
                            appState={appState}
                            isFileMenu={true}
                            anchorRef={anchorRef}
                        />

                        <SelectLanguage
                            appDispatch={appDispatch}
                            appState={appState}
                            languageArray={fileLangs}
                            data1={data}
                            targetLang={targetLang}
                            fileName={fileName}
                            setTargetLang={setTargetLang}
                            rowsPerPage={rowsPerPage}
                            setIsSetLang={setIsSetLang}
                            role={currentRole}
                            setRecallTM={setRecallTM}
                        />

                        <Box className={classes.headerItem}>
                            {/*{JSON.stringify(appState.currentUser)}*/}
                            <Button color="inherit" onClick={handleClick}>
                                {/*<LanguageIcon color="primary" fontSize="medium" />*/}
                                <Box>
                                    <Typography className={classes.headerFont} component={'span'} variant="body2" style={{ textTransform: 'capitalize' }}>
                                        {appState.mtpeService ? t('header.translation') : service?.name}
                                    </Typography>
                                </Box>
                            </Button>
                            <Menu
                                id="UserMenu"
                                className={classes.headerMenu}
                                anchorEl={anchorEl}
                                keepMounted
                                open={currentRole === "PM" ? Boolean(anchorEl) : false}
                                onClose={handleClose}
                                TransitionComponent={Fade}
                                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                                PaperProps={{
                                    style: { minWidth: 200 },
                                }}
                            >
                                {(headerData?.services && headerData?.services.length > 0) && headerData.services.map((item: any, idx: number) => {
                                    if (item.code !== "")
                                        return <MenuItem key={idx} disabled={service === item?.name.toLowerCase()} onClick={() => selectService(item)}>{item?.name}</MenuItem>
                                })}
                            </Menu>

                        </Box>

                        <Box className={classes.fileNameStyles}>
                            <SelectDocument
                                data={headerData?.files}
                                chooseFile={handleCloseFile}
                                setIsSelectDoc={setIsSelectDoc}
                                role={currentRole}
                                anchorElMenu={anchorElMenu}
                                anchorElButton={anchorElButton}
                                open={open}
                                handleClickMenu={handleClickMenu}
                                handleCloseMenu={handleCloseMenu}
                                appState={appState}
                                isFileMenu={false}
                                anchorRef={anchorRef}
                            />
                        </Box>
                        {showProgressBar()}

                        {
                            progressData?.getFileProgress?.totalLockedNotconfirmed > 0 &&
                            <Box>
                                <Typography component={'span'} variant="body2" className={classes.errorPrompt}>
                                    {
                                        `${progressData?.getFileProgress?.totalLockedNotconfirmed} Locked ${progressData?.getFileProgress?.totalLockedNotconfirmed === 1 ? 'Segment is' : 'Segments are'} Untranslated!`
                                    }
                                </Typography>
                            </Box>
                        }

                    </Box>

                    <Box display="flex" alignItems="center">
                        {/* <Button disabled={appState.selectedService.isAssigned == 1 ? false : true} onClick={() => handleProjectSubmit()} color="inherit">
                            <Icons.PublishIcon style={{ opacity: appState.selectedService.isAssigned == 1 ? 1 : 0.3 }} color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>
                                <Typography component={'span'} variant="body2"><Trans i18nKey="header.submit" /></Typography>
                            </Box>
                        </Button> */}

                        <LightTooltip title={t('header.settings') as any}>
                            <IconButton color="inherit" onClick={() => setOpenSetting(true)}>
                                <Icons.SettingsIcon className={classes.headerSvg} color="action" fontSize="medium" />
                            </IconButton>
                        </LightTooltip>

                        <LightTooltip title={t('header.shortcut') as any}>
                            <IconButton color="inherit" onClick={() => setOpenShortcut(true)}>
                                <Icons.LayersIcon className={classes.headerSvg} color="action" fontSize="medium" />
                            </IconButton>
                        </LightTooltip>

                        {/* <LightTooltip title={t('header.helpCenter') as any}>
                            <IconButton color="inherit">
                                <Icons.LiveHelpIcon className={classes.headerSvg} color="action" fontSize="medium" />
                            </IconButton>
                        </LightTooltip> */}
                        {/* 
                        <Button color="inherit"
                            onClick={() => {
                                const token = localStorage.getItem('access_token');
                                localStorage.removeItem('access_token');
                                let logoutUrl: any = process.env?.REACT_APP_SSO_LOGOUT_URL;
                                window.location.href = logoutUrl + token;
                            }}>
                            <Icons.SupervisedUserCircle color="action" fontSize="medium" />
                            <Box ml={.5} mr={1}>

                                <Typography component={'span'} variant="body2">{userData?.getCurrentUserDetails?.name}</Typography>
                            </Box>
                        </Button> */}

                        <Button aria-controls="simple-menu" aria-haspopup="true" onClick={handleClickLogout}>
                            <Icons.SupervisedUserCircle className={classes.headerSvg} color="action" fontSize="medium" />
                            <Box ml={0.3}>
                                {userData?.getCurrentUserDetails?.name}
                            </Box>
                        </Button>
                        <Menu
                            className={classes.headerMenu}
                            id="UserMenu"
                            anchorEl={anchorElLogout}
                            keepMounted
                            open={Boolean(anchorElLogout)}
                            onClose={handleCloseLogout}
                            TransitionComponent={Fade}
                            anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                            transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                            PaperProps={{
                                style: { minWidth: 200 },
                            }}
                        >
                            <MenuItem onClick={() => {
                                setLogoutLoading(true);
                                if (!logoutLoading) {
                                    logoutMutation();
                                }
                            }} >
                                <ExitToAppIcon className={classes.logoutIcon} />{t('header.logout')}</MenuItem>

                        </Menu>

                        <Box className={classes.logoDivider}>
                            <img src="/assets/images/mars-editor-logo.svg" className={classes.logoStyle} alt="MarsEditor" />
                        </Box>
                    </Box>
                </Toolbar>
            </AppBar>

            <SettingModal
                appDispatch={appDispatch}
                appState={appState}
                setThemeType={setThemeType}
                themeType={themeType}
                setOpen={setOpenSetting}
                open={openSetting}
            />
            <ShortcutModal
                setOpen={setOpenShortcut}
                open={openShortcut}
            />

            <SubmitModal
                openSubmit={openSubmit}
                setOpenSubmit={setOpenSubmit}
                setForceSubmit={setForceSubmit}
                showSubmitError={showSubmitError}
            />

            <Snackbar className={classes.snackBarStyles} key={t('menu.pasteShortcut')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} open={submitAlert}
                autoHideDuration={4000} onClose={handleSnackBarClose}>
                <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="error">
                    {showSubmitError}
                </Alert>
            </Snackbar>

            <Snackbar className={classes.snackBarStyles} key={t('header.submitProject')} anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }} open={showSubmitSuccess}
                autoHideDuration={4000} onClose={handleSnackBarClose}>
                <Alert className={classes.alertIcon} onClose={handleSnackBarClose} severity="success" style={{ backgroundColor: "#F77D3D" }}>
                    {t('header.submitProject')}
                </Alert>
            </Snackbar>

            <CustomSnackbar
                error={gqlError}
                open={gqlErrorSnackBar}
                onClose={handleErrorSnackBarClose}
            />
        </>
    )
}

export default React.memo(Header);