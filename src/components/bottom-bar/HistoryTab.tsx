import React from 'react';
import { TableHead } from '@material-ui/core';
import { Table, TableBody, TableCell, TableContainer, TableRow } from "@material-ui/core";
import { TabPanel } from 'src/material-ui';
import useStyles from './BottomBarStyles';
import { useTranslation } from 'react-i18next';

interface IProps {
    value: string;
    data: any;
    source: string;
}

const HistoryTab = ({ value, data, source }: IProps) => {
    const classes: any = useStyles();

    const { t } = useTranslation()

    function escapeRegExp(string: any) {
        return string.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); // $& means the whole matched string
    }

    return (
        <TabPanel value={value} index="history">
            <>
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
                                        <TableCell>{source}</TableCell>
                                        {/* <TableCell>{val.translation?.replace(new RegExp(escapeRegExp('<div>'), 'g'), '')
                                        ?.replace(new RegExp(escapeRegExp('</div>'), 'g'), '')}</TableCell> */}
                                        <TableCell dangerouslySetInnerHTML={{ __html: val.translation }} />
                                        <TableCell>{val.state}</TableCell>
                                        <TableCell>{val.user}</TableCell>
                                    </TableRow>
                                ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </>
        </TabPanel>
    )
}

export default React.memo(HistoryTab);