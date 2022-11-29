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

    const historyRecord = [{
        date: "2021-06-16 10:45:44",
        translation: "111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation",
        state: "Translaion",
        user: "用户名"
    }]

    return (
        <TabPanel value={value} index="history">
            <>
                <TableContainer>
                    <Table className={classes.historyTable}>
                        <TableHead>
                            <TableRow>
                                <TableCell align="center">{t('history.time')}</TableCell>
                                <TableCell align="center">{t('history.sourceText')}</TableCell>
                                <TableCell align="center">{t('history.targetText')}</TableCell>
                                <TableCell align="center">{t('history.task')}</TableCell>
                                <TableCell align="center">{t('history.editor')}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {data?.getSegmentHistory && data?.getSegmentHistory.map((val: any) => (
                                <TableRow>
                                    <TableCell>{val.date}</TableCell>
                                    <TableCell>{source}</TableCell>
                                    <TableCell>{val.translation}</TableCell>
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