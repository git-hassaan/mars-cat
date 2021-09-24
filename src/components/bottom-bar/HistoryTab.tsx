import React from 'react';
import { TableHead } from '@material-ui/core';
import {  Table, TableBody, TableCell, TableContainer, TableRow } from "@material-ui/core";
import { TabPanel } from 'src/material-ui';
import useStyles from './BottomBarStyles';

interface IProps{
    value: string
}

const HistoryTab = ({value}:IProps) => {
    const classes = useStyles();

    return(
        <TabPanel value={value} index="history">
            <>
            <TableContainer>
                <Table className={classes.historyTable}>
                    <TableHead>
                        <TableRow>
                            <TableCell align="center">Time</TableCell>
                            <TableCell align="center">Source Text</TableCell>
                            <TableCell align="center">Target Text</TableCell>
                            <TableCell align="center">Task</TableCell>
                            <TableCell align="center">Editor</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        <TableRow>
                            <TableCell>2021-06-16 10:45:44</TableCell>
                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                            <TableCell>111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation</TableCell>
                            <TableCell>Translaion</TableCell>
                            <TableCell>用户名</TableCell>

                        </TableRow>
                        <TableRow>
                            <TableCell>2021-06-16 10:45:44</TableCell>
                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                            <TableCell>111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation</TableCell>
                            <TableCell>Translaion</TableCell>
                            <TableCell>用户名</TableCell>

                        </TableRow>
                        <TableRow>
                            <TableCell>2021-06-16 10:45:44</TableCell>
                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                            <TableCell>111Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Coperation</TableCell>
                            <TableCell>Translaion</TableCell>
                            <TableCell>用户名</TableCell>

                        </TableRow>
                    </TableBody>
                </Table>
            </TableContainer>
            </>
        </TabPanel>
    )
}

export default React.memo(HistoryTab);