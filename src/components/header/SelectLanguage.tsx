import React, { MouseEvent, useEffect, useState, } from 'react';
import { Typography, Box, Button, MenuItem, Menu, Fade } from "@material-ui/core";
import { LanguageIcon } from 'src/material-ui';
import { ISegment } from 'src/interfaces';
import useStyles from './HeaderStyles';
import axios from 'axios';
import { useSelectedObj } from 'src/routes/custom-hooks/SelectedObjContext';
// import axios from 'axios';


interface IProps {
    appDispatch: Function,
    appState: any,
    languageArray: ISegment[],
    data1: any,
    targetLang: any,
    fileName: string,
    setTargetLang: Function,
    rowsPerPage: any,
    setIsSetLang: any,
    role: any,
    setRecallTM: any
}


const SelectLanguage = ({ appDispatch, appState, languageArray, data1, fileName, setTargetLang, targetLang, rowsPerPage, setIsSetLang, role, setRecallTM }: IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [language, setLanguage] = useState(targetLang ? (languageArray.find((item: any) => item.code == targetLang)) : (languageArray ? languageArray[0] : undefined));

    const { handleSelect } = useSelectedObj();

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
        setIsSetLang(true)
    };

    const handleClose = () => {
        setAnchorEl(null);
        setIsSetLang(false);
    };

    const selectLanguage = (val: any) => {
        setLanguage(val);
        setTargetLang(val?.code);
        handleClose();
    };

    useEffect(() => {
        if (languageArray) {

            let lang: any = languageArray[0];

            if (targetLang) {
                lang = languageArray.find((item: any) => item.code == targetLang);
            }

            setLanguage(lang);
        }
    }, [languageArray, targetLang]);

    useEffect(() => {
        setSegmentsDispatch();
    }, [data1, fileName, language, targetLang]);

    const setSegmentsDispatch = () => {

        let segments = data1?.getFileSegmentsByLanguage?.segments;
        if (segments && segments?.length > 0) {

            setTimeout(() => {
                appDispatch({
                    type: 'CONVERT_DATA',
                    isFromReplace: false,
                    replacedData: [],
                    pagination: data1?.getFileSegmentsByLanguage?.pagination,
                    searchCounts: data1?.getFileSegmentsByLanguage?.searchCounts,
                    segments: data1?.getFileSegmentsByLanguage?.segments,
                    rowsPerPage: rowsPerPage
                })
            }, 500);

            setTimeout(() => {
                setRecallTM((prev: boolean) => !prev);
            }, 500);

        }
    }



    return (
        <Box className={classes.headerItem}>
            <Button color="inherit" onClick={handleClick}>
                <LanguageIcon className={classes.headerSvg} color="primary" fontSize="medium" />
                <Box ml={1}>
                    <Typography className={classes.headerFont} component={'span'} variant="body2" style={{ textTransform: 'capitalize' }}>{language?.name}</Typography>
                </Box>
            </Button>
            <Menu
                id="UserMenu"
                className={classes.headerMenu}
                anchorEl={anchorEl}
                keepMounted
                open={role === "PM" ? Boolean(anchorEl) : false}
                onClose={handleClose}
                TransitionComponent={Fade}
                anchorOrigin={{ vertical: 'bottom', horizontal: 'left' }}
                transformOrigin={{ vertical: 'top', horizontal: 'left' }}
                PaperProps={{
                    style: { minWidth: 200 },
                }}
            >
                {(languageArray && languageArray.length > 0) && languageArray.map((item: any, idx: number) => {
                    return <MenuItem key={idx} disabled={language === item?.name} onClick={() => selectLanguage(item)}>{item?.name}</MenuItem>
                })}
            </Menu>

        </Box>
    )
}

export default React.memo(SelectLanguage);