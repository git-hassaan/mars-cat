import React, { useState } from "react";
import { Avatar, Box, Button, Checkbox, Divider, FormControlLabel, IconButton, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, TextField } from "@material-ui/core";
import SearchIcon from '@material-ui/icons/Search';
import ArrowDownwardRoundedIcon from '@material-ui/icons/ArrowDownwardRounded';
import ArrowUpwardRoundedIcon from '@material-ui/icons/ArrowUpwardRounded';
import CachedRoundedIcon from '@material-ui/icons/CachedRounded';
import FormatPaintOutlinedIcon from '@material-ui/icons/FormatPaintOutlined';
import CheckRoundedIcon from '@material-ui/icons/CheckRounded';
import HelpOutlineRoundedIcon from '@material-ui/icons/HelpOutlineRounded';
import WarningIcon from '@material-ui/icons/Warning';
import BorderColorOutlinedIcon from '@material-ui/icons/BorderColorOutlined';
import LinkOutlinedIcon from '@material-ui/icons/LinkOutlined';
import { ReactComponent as ListSearch } from '../../shared/icons/list-search.svg';
import { ReactComponent as Clean } from '../../shared/icons/clean.svg';
import useStyles from "./HomeStyles";

const TranslationTable = () => {
	const classes = useStyles();
    const [caseSensitive, setCaseSensitive] = useState(false);

    const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCaseSensitive(event.target.checked);
    };


	return (
		<Box>
            <Paper className={classes.boxWrap} elevation={1}>
                <Box p={3} display="flex" flexWrap="wrap" justifyContent="space-between">
                    <Box className={classes.searchIcon} mr={2.75}>
                        <ListSearch />
                    </Box>
                    <Box className={classes.fieldWrap} position="relative">
                        <TextField variant="outlined" size="small" placeholder="Original" />
                        <TextField variant="outlined" size="small" placeholder="Translation" />
                        <TextField variant="outlined" size="small" placeholder="Replace with" style={{width: '100%',marginTop:16}} />
                        <Box position="absolute" bottom={0} right={-220}>
                            <Button size="small" variant="contained" color="primary" className={classes.replaceBtn} disableElevation>Replace</Button>
                            <Button size="small" variant="contained" color="primary" className={classes.replaceBtn} disableElevation>Replace All</Button>
                        </Box>
                    </Box>
                    <Box height={48} ml={3} mt={-1} display="flex">
                        <FormControlLabel
                            control={<Checkbox checked={caseSensitive} onChange={handleCaseCheck} name="caseSensitive" />}
                            label="Aa"
                        />
                        <IconButton>
                            <ArrowDownwardRoundedIcon />
                        </IconButton>
                        <IconButton>
                            <ArrowUpwardRoundedIcon />
                        </IconButton>
                        <IconButton>
                            <CachedRoundedIcon />
                        </IconButton>
                        <IconButton>
                            <Clean />
                        </IconButton>
                    </Box>
                </Box>
                <Divider />
                <Box p={3}>
                    <TableContainer>
                        <Table className={`${classes.translationTable} custom-table`} aria-label="simple table">
                            <TableBody>
                                {Array(9).fill('').map(()=> (
                                    <>
                                        <TableRow>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="baseline">1 <LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                            </TableCell>
                                            <TableCell>凝心聚力，继往开来 携手共谱合作新篇章</TableCell>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                                    <CheckRoundedIcon color="primary" />
                                                    <Avatar className={classes.textStatus} variant="square">AT</Avatar>
                                                </Box>
                                            </TableCell>
                                            <TableCell>Keeping up the Momentum and Working Together for a New Chapter in China</TableCell>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                                    <HelpOutlineRoundedIcon />
                                                    <WarningIcon color="primary" />
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="baseline">2 <LinkOutlinedIcon className="font_14" /></Box>
                                            </TableCell>
                                            <TableCell>中华人民共和国主席 习近平</TableCell>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                                    <BorderColorOutlinedIcon />
                                                    <Avatar className={classes.textStatus} variant="square">AP</Avatar>
                                                </Box>
                                            </TableCell>
                                            <TableCell>Xi Jinping, President of the People’s Republic of China</TableCell>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                                    <HelpOutlineRoundedIcon />
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                        <TableRow>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="baseline">3 <LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                            </TableCell>
                                            <TableCell>尊敬的各位同事，</TableCell>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                                    <BorderColorOutlinedIcon />
                                                </Box>
                                            </TableCell>
                                            <TableCell>Dear <del>Colleagues</del>, <ins>Workers</ins>,</TableCell>
                                            <TableCell>
                                                <Box display="flex" justifyContent="space-between" alignItems="center">
                                                    <HelpOutlineRoundedIcon />
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    </>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
		</Box>
	);
}

export default React.memo(TranslationTable);