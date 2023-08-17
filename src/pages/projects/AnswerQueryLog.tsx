import React, { useState } from 'react';
import {
    Paper,
    Table,
    TableContainer,
    TableHead,
    TableBody,
    TableRow,
    TableCell,
    TextField,
    IconButton,
    Typography,
    Box,
} from '@material-ui/core';
import useStyles from "../../pages/projects/AnswerQueryLogStyles";
import EditIcon from '@material-ui/icons/Edit';
import SaveIcon from '@material-ui/icons/Save';
import { useNavigate } from 'react-router-dom';


export default function AnswerQueryLog() {
    const classes = useStyles({});

    const [editedIndex, setEditedIndex] = useState(-1);
    const [editedAnswer, setEditedAnswer] = useState('');

    const [queryLog, setQueryLog] = useState([
        {
            fileName: 'Test_current-Products-Export-2023-May-29-1232（Content ID199&252).xlsx.sdlxliff',
            question: 'How are you?',
            answer: 'hello hi',
        },
        {
            fileName: 'Test_current-Products-Export-2023-May-29-1232（Content ID199&252).xlsx.sdlxliff',
            question: 'How are you?',
            answer: 'hello hi',
        },
        // Add more log entries here
    ]);

    const handleEditClick = (index: any, answer: any) => {
        setEditedIndex(index);
        setEditedAnswer(answer);
    };

    const handleSaveClick = (index: any) => {
        // Update the answer in the queryLog array
        const updatedQueryLog = [...queryLog];
        updatedQueryLog[index].answer = editedAnswer;
        setQueryLog(updatedQueryLog);
        // Reset the editedIndex and editedAnswer
        setEditedIndex(-1);
        setEditedAnswer('');
    };

    const navigate = useNavigate();

    const navigatePtojectList = () => {
        navigate('/');
    };

    return (
        <Box px={5} py={5}>
            <Box pb={5} display={'flex'} justifyContent={'space-between'} alignItems={'center'}>
                <Box className={classes.logoStyles}>
                    <img style={{ cursor: 'pointer' }} src="/assets/images/logo.svg" alt="MarsCat" onClick={navigatePtojectList} />
                </Box>

                <Typography className={classes.qlHeading}>
                    Query Log
                </Typography>
            </Box>

            <Typography className={classes.projectHeading}>
                Project Name: <Box ml={1} fontWeight={500} className={classes.projectName}>Trados SDLPPX</Box>
            </Typography>
            <Paper>

                <TableContainer className={classes.tblContainer}>
                    <Table className={classes.table} aria-label="Query Log Table">
                        <TableHead>
                            <TableRow className={classes.tblRow}>
                                <TableCell className={classes.tblCellStyle}>File Name</TableCell>
                                <TableCell className={classes.tblCellStyle}>Question</TableCell>
                                <TableCell className={classes.tblCellStyle}>Answer</TableCell>
                                <TableCell className={classes.tblCellStyle}>Action</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {queryLog.map((logEntry, index) => (
                                <TableRow key={index} className={classes.rowStyles}>
                                    <TableCell style={{ width: '25%' }} className={classes.tblData}>{logEntry.fileName}</TableCell>
                                    <TableCell style={{ width: '35%' }} className={classes.tblData}>{logEntry.question}</TableCell>
                                    <TableCell style={{ width: '35%' }} className={classes.tblData}>
                                        {editedIndex === index ? (
                                            <TextField
                                                className={classes.projectFeilds}
                                                variant="outlined"
                                                size="small"
                                                style={{ width: "100%" }}
                                                value={editedAnswer}
                                                onChange={(e) => setEditedAnswer(e.target.value)}
                                            />
                                        ) : (
                                            logEntry.answer
                                        )}
                                    </TableCell>
                                    <TableCell style={{ width: '5%' }} className={classes.tblData}>
                                        {editedIndex === index ? (
                                            <IconButton size='medium' onClick={() => handleSaveClick(index)}>
                                                <SaveIcon fontSize='small' />
                                            </IconButton>
                                        ) : (
                                            <IconButton size='medium'
                                                onClick={() => handleEditClick(index, logEntry.answer)}
                                            >
                                                <EditIcon fontSize='small' />
                                            </IconButton>
                                        )}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>
        </Box>

    );
}