import React, { MouseEvent, useEffect, useState, } from 'react';
import { Typography, Box, Button, MenuItem, Menu, Fade } from "@material-ui/core";
import { LanguageIcon } from 'src/material-ui';
import { ISegment } from 'src/interfaces';
import useStyles from './HeaderStyles';
import axios from 'axios';


interface IProps {
    appDispatch: Function,
    languageArray: ISegment[],
    data1: any,
    fileName: string,
}


const SelectLanguage = ({ appDispatch, languageArray, data1, fileName }: IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
    const [language, setLanguage] = useState(languageArray ? languageArray[0] : undefined);

    const handleClick = (event: MouseEvent<HTMLElement>) => {
        setAnchorEl(event.currentTarget);
    };

    const handleClose = () => {
        setAnchorEl(null);
    };

    const selectLanguage = (val: any) => {
        setLanguage(val);
        handleClose();
    }

    useEffect(() => {
        if (languageArray) {
            let lang = languageArray[0];
            setLanguage(lang);
        }
    }, [languageArray]);

    const [segmentsData, setSegmentsData]: any = useState([]);

    useEffect(() => {
        setSegmentsDispatch();
    }, [data1, fileName]);

    const setSegmentsDispatch = () => {
        let temp: any = [];
        let files = data1?.getFileSegments?.files;
        if (files) {
            files.forEach((element: any) => {
                if (element?.name === fileName) {
                    let units = element?.units;
                    if (units)
                        units.forEach((element2: any) => {
                            let segments = element2.segments[0];
                            let segments_data = {
                                id: segments?.sSegmentId,
                                source: segments.source,
                                target: segments.target,
                                state: segments.state,
                                //  words: segments.words,
                                isLocked: segments.isLocked,
                                tSegmentId: segments.tSegmentId,
                                sSegmentId: segments.sSegmentId,
                                tl: language?.code,
                                // __typename: segments.__typename
                            }
                            temp.push(segments_data)
                        });
                }
            });
            // console.log('temp ==> ', JSON.stringify(temp, null, 4));
            setSegmentsData(temp);
        } else {

            axios.get(`/assets/json/english.json`)
                .then((res: any) => {
                    appDispatch({
                        type: 'CONVERT_DATA',
                        payload: res.data.segments
                    })
                })
        }
    }



    useEffect(() => {

        // axios.get(`/assets/json/english.json`)
        //     .then((res: any) => {
        //         appDispatch({
        //             type: 'CONVERT_DATA',
        //             payload: res.data.segments
        //         })
        //     })
        // console.log('-=0==> ', segmentsData);

        if (segmentsData)
            appDispatch({
                type: 'CONVERT_DATA',
                payload: segmentsData
            })

    }, [language, appDispatch, segmentsData]);




    return (
        <Box ml={2}>
            <Button color="inherit" onClick={handleClick}>
                <LanguageIcon color="primary" fontSize="medium" />
                <Box ml={1}>
                    <Typography component={'span'} variant="body2" style={{ textTransform: 'capitalize' }}>{language?.name}</Typography>
                </Box>
            </Button>
            <Menu
                id="UserMenu"
                className={classes.headerMenu}
                anchorEl={anchorEl}
                keepMounted
                open={Boolean(anchorEl)}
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