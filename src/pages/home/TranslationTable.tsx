import React, { useEffect, useState } from "react";
import { Avatar,
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    TextField,
    Tooltip 
} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import { useRenderTags } from "src/helpers";
import { IAppState, ISegment } from "src/interfaces";
import useStyles from "./HomeStyles";

interface IProps{
    appState: IAppState,
    appDispatch: Function
}

const TranslationTable = ({appState, appDispatch}:IProps) => {
	const classes = useStyles();
    const [caseSensitive, setCaseSensitive] = useState(false);
    const [selected, setSelected] = useState<string|number>('');
    const {renderTags} = useRenderTags();

    const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCaseSensitive(event.target.checked);
    };

    const handleInput = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        let rowHtml = e.target.innerHTML;
        let lastRedoH = appState.redoHistory[appState.redoHistory.length-1];
        let lastUndoH = appState.undoHistory[appState.undoHistory.length-1];
        let redoFound = (lastRedoH && lastRedoH.history === rowHtml);
        let undoFound = (lastUndoH && lastUndoH.history === rowHtml);
        let maxLength = (appState.undoHistory.length+appState.redoHistory.length)

        if(!redoFound && !undoFound && (maxLength<11)){
            appDispatch({
                type: 'ADD_HISTORY',
                payload: {
                    id: row.id,
                    history: rowHtml
                }
            })
        }
    }

    const handleFocus = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        setSelected(row.id);

        let element = document.getElementById('custom-editor'+row.id);
        element?.addEventListener('paste', function(e:any){
            var text = e.clipboardData.getData('text/plain')
            document.execCommand('insertText', false, text)
            e.preventDefault()
        });

        let oldUndoH = [...appState.undoHistory];
        let findRow = oldUndoH.find(undoH => undoH.id === row.id);
        let maxLength = (appState.undoHistory.length+appState.redoHistory.length)

        if(findRow === undefined && (maxLength<11)){
            appDispatch({
                type: 'ADD_HISTORY',
                payload: {
                    id: row.id,
                    history: e.target.innerHTML
                }
            })
        }
    }

	return (
		<Box>
            <Paper className={classes.boxWrap} elevation={1}>
                <Box p={3} display="flex" justifyContent="space-between">
                    <Box className={classes.searchIcon} mr={2.75}>
                        <Icons.ListSearchIcon className="custom_icon" />
                    </Box>
                    <Box className={classes.fieldWrap} position="relative">
                        <TextField variant="outlined" size="small" placeholder="Original" />
                        <TextField variant="outlined" size="small" placeholder="Translation" />
                        <TextField variant="outlined" size="small" placeholder="Replace with" className={classes.replaceWithField} />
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
                        <Tooltip title="Up">
                            <IconButton>
                                <Icons.ArrowUpwardRoundedIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Down">
                            <IconButton>
                                <Icons.ArrowDownwardRoundedIcon />
                            </IconButton>
                        </Tooltip>
                        <IconButton>
                            <Icons.CachedRoundedIcon />
                        </IconButton>
                        <IconButton style={{width:48}}>
                            <Icons.CleanIcon className="custom_icon" />
                        </IconButton>
                    </Box>
                </Box>
                <Divider />
                <Box p={3}>
                    <TableContainer>
                        <Table className={`${classes.translationTable} custom-table`} aria-label="simple table">
                            <TableBody>
                                {appState.data.map((row:ISegment) => {
                                    let target;
                                    if(appState.showWhiteSpace){
                                        target = row.t.replaceAll(' ','<span class="dotChar">&#8226;</span>');
                                    }
                                    return (
                                    <TableRow key={row.id} className={`${selected===row.id ? 'active':''}`}>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="baseline">
                                                {row.id} 
                                                <Icons.LinkOutlinedIcon color="primary" className="font_14" />
                                            </Box>
                                        </TableCell>
                                        <TableCell id={"source-td"+row.id} >
                                            <div dangerouslySetInnerHTML={{ __html: renderTags(row.s)}} />
                                            <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.CheckRoundedIcon color="primary" />
                                                <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AT</Avatar>
                                                {/* <Icons.EditIcon className="custom_icon" />
                                                <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AP</Avatar>
                                                <Icons.CheckCircleIcon className="color_success" />
                                                <Icons.ErrorIcon color="secondary" />
                                                <Icons.LockIcon />
                                                <Icons.CheckCircleIcon color="primary" />
                                                <Avatar className={`${classes.textStatus} transparent`} variant="square">92</Avatar>
                                                <Avatar className={`${classes.textStatus} transparent`} variant="square">AT</Avatar>
                                                <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar>
                                                <Avatar className={`${classes.textStatus} bg_success`} variant="square">CM</Avatar> */}
                                            </Box>
                                        </TableCell>
                                        <TableCell 
                                            id={"custom-editor"+row.id} 
                                            suppressContentEditableWarning={true} 
                                            contentEditable
                                            // @ts-ignore
                                            onInput={e => handleInput(e,row)}
                                            // @ts-ignore
                                            onFocus={e => handleFocus(e,row)}
                                            onDrop={e => e.preventDefault()}
                                        >
                                            <div dangerouslySetInnerHTML={{ __html: renderTags(target?target:row.t)}} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.HelpOutlineRoundedIcon />
                                                <Icons.WarningIcon color="primary" />
                                                {/* <Icons.HelpIcon className={classes.infoIconBlue} />
                                                <Icons.SmsOutlinedIcon className="clickable_icon" />
                                                <Icons.ReportProblemOutlinedIcon /> */}
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                    )
                                })}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
		</Box>
	);
}

export default React.memo(TranslationTable);