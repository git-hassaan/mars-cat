import React from 'react';
import { TableHead } from '@material-ui/core';
import { Table, TableBody, TableCell, TableContainer, TableRow } from "@material-ui/core";
import { TabPanel } from 'src/material-ui';
import useStyles from './BottomBarStyles';
import { useTranslation } from 'react-i18next';

interface IProps {
    value: string
}
const VerifyTab = ({ value }: IProps) => {
    const classes = useStyles();

    const { t } = useTranslation();
    return (
        <TabPanel value={value} index="verify">
            <>
                <TableContainer>
                    <Table className={classes.QATable}>
                        <TableHead>
                            <TableRow>
                                <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('verifyResult.segment')}</TableCell>
                                <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('verifyResult.details')}</TableCell>
                                <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('verifyResult.severity')}</TableCell>
                                <TableCell style={{ textTransform: 'capitalize' }} align="center">{t('verifyResult.status')}</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            <TableRow>
                                <TableCell>6</TableCell>
                                <TableCell>原文与译文相同</TableCell>
                                <TableCell>轻微错误</TableCell>
                                <TableCell>忽略</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>15</TableCell>
                                <TableCell>原文与译文相同</TableCell>
                                <TableCell>一般错误</TableCell>
                                <TableCell>恢复</TableCell>
                            </TableRow>
                            <TableRow>
                                <TableCell>30</TableCell>
                                <TableCell>原文与译文相同</TableCell>
                                <TableCell>严重错误</TableCell>
                                <TableCell>恢复</TableCell>
                            </TableRow>
                        </TableBody>
                    </Table>
                </TableContainer>
            </>
        </TabPanel>
    )
}

export default React.memo(VerifyTab);