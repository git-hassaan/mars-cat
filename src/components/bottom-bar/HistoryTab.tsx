import React from 'react';
import { Box, TableHead } from '@material-ui/core';
import { Table, TableBody, TableCell, TableContainer, TableRow, CircularProgress } from "@material-ui/core";
import { TabPanel } from 'src/material-ui';
import useStyles from './BottomBarStyles';
import { useTranslation } from 'react-i18next';
import { renderTags } from 'src/helpers';
import CustomNoRowsOverlay from './CustomNoRowsOverlay';

interface IProps {
    value: string;
    data: any;
    source: string;
    loadingHistoryTab: any;
    expanded: any;
    height: any;
    sourceLanguage: any;
    targetLanguague: any;
}

const HistoryTab = ({ value, data, source, loadingHistoryTab, expanded, height, sourceLanguage, targetLanguague }: IProps) => {
    const classes: any = useStyles();

    const { t } = useTranslation()

    function escapeRegExp(string: any) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
    }

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };

    const tl: any = getQueryParam('tl');

    const getLanguageStyle = (str: string) => {
        const rightLang = ['arc', 'dv', 'fa', 'ha', 'he',
            'khw', 'ks', 'ku', 'ps', 'ur', 'yi', 'ar']
        const lang = str?.split("-");
        if (rightLang.find((item: any) => item === lang[0])) {
            const styl: any = { direction: 'rtl', textAlign: 'right' };
            return styl;
        } else {
            const styl: any = { direction: 'ltr', textAlign: 'left' };
            return styl;
        }
    }

    return (
        <TabPanel value={value} index="history">
            <div style={{ height: expanded ? (height - 54) + "px" : 250, overflowY: !loadingHistoryTab ? "auto" : "hidden" }}>
                {data?.getSegmentHistory && data?.getSegmentHistory.length === 0 ?
                    <CustomNoRowsOverlay height={height} /> :
                    loadingHistoryTab ?
                        <Box style={{ minHeight: 300 }} display={'flex'} alignItems={"center"} justifyContent={"center"}>
                            <CircularProgress disableShrink />
                        </Box> :

                        <TableContainer>
                            <Table className={classes.historyTable}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('history.time')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('history.sourceText')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('history.targetText')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('history.task')}</TableCell>
                                        <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('history.user')}</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    {data?.getSegmentHistory && data?.getSegmentHistory
                                        .slice() // Create a shallow copy to avoid mutating the original array
                                        .sort((a: any, b: any) => new Date(b.date).getTime() - new Date(a.date).getTime())
                                        .map((val: any) => (
                                            <TableRow>
                                                <TableCell>{val.date}</TableCell>
                                                <TableCell
                                                    style={{
                                                        ...getLanguageStyle(sourceLanguage),
                                                    }}
                                                    dangerouslySetInnerHTML={{
                                                        __html: renderTags(source, sourceLanguage),
                                                    }} />
                                                {/* <TableCell>{val.translation?.replace(new RegExp(escapeRegExp('<div>'), 'g'), '')
                                        ?.replace(new RegExp(escapeRegExp('</div>'), 'g'), '')}</TableCell> */}
                                                <TableCell
                                                    style={{
                                                        ...getLanguageStyle(tl),
                                                    }}
                                                    dangerouslySetInnerHTML={{
                                                        __html: renderTags(val.translation, targetLanguague),
                                                    }} />
                                                <TableCell>{val.state}</TableCell>
                                                <TableCell>{val.user}</TableCell>
                                            </TableRow>
                                        ))}
                                </TableBody>
                            </Table>
                        </TableContainer>
                }
            </div>
        </TabPanel>
    )
}

export default React.memo(HistoryTab);