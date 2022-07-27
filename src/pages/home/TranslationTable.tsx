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
import Menu from "../../components/menu/Menu";
// import Editor from '../../components/marsEditor';

import {Markup} from 'interweave';

interface IProps{
    appState: IAppState,
    appDispatch: Function,
}

const TranslationTable = ({appState, appDispatch}:IProps) => {
	const classes = useStyles();
    const [caseSensitive, setCaseSensitive] = useState(false);
    const [selected, setSelected] = useState<string|number>('');
    const {renderTags} = useRenderTags();

    /* ContextMenu code */

    const [x, setX] = useState<any>(0);
    const [y, setY] = useState<any>(0);
    const [showMenu, setShowMenu] = useState(false);

    const handleContextMenu = 
        (e:any) => {
        e.preventDefault();

        e.clientX + 347 > window.innerWidth ? setX(`${window.innerWidth - 377}px`) : setX(e.clientX);

       {/* if(e.clientY + 477 > window.innerHeight){
            console.log("greater")
           setY(`${window.innerHeight - 375}px`);
        }else if(e.clientY + 477 < window.innerHeight){
            console.log("smaller")
            setY(`${window.innerHeight - 570}px`);
        }    */}

        if(e.clientY<350){
            if(window.scrollY>320 && window.scrollY < 360){
                setY(`${e.clientY+250}px`);
            } else {
                setY(`${e.clientY+0}px`);
            }
        }else if(e.clientY > 650 && window.scrollY > 360) {
            setY(`${e.clientY-10}px`);
        }else{
            setY(`${e.clientY-50}px`);
        }
        
        // e.pageY + 477 < window.innerHeight ? setYPos(`${window.innerHeight - 525}px`) : setYPos(`${e.pageY}px`);

        // setX(e.clientX);
        // setY(e.clientY - window.innerHeight+900);

        setShowMenu(true);
        }
  

    useEffect(() => {
        const handleClick  = () => {
            showMenu && setShowMenu(false);
        };
        document.addEventListener("click", handleClick);
        // document.addEventListener("contextmenu", handleContextMenu);
        return () => {
        document.removeEventListener("click", handleClick);
        document.removeEventListener("contextmenu", handleContextMenu);
        };
    });



    /* End ContextMenu */


    const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCaseSensitive(event.target.checked);
    };

    const handleInput = (e:React.ChangeEvent<HTMLInputElement>, row: ISegment) => {
        let rowHtml = e.target.innerHTML;
        let lastRedoH = appState.redoHistory[appState.redoHistory.length-1];
        let lastUndoH = appState.undoHistory[appState.undoHistory.length-1];
        let redoFound = (lastRedoH && lastRedoH.history === rowHtml);
        let undoFound = (lastUndoH && lastUndoH.history === rowHtml);

        if(!redoFound && !undoFound){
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

        // element?.addEventListener('contextmenu', function(e:any){
        //     e.preventDefault();
        //     const xPos = e.pageX + "px";
        //     const yPos = e.pageY + "px";
        // });
        
        /* ContextMenu Event*/ 

        element?.addEventListener("contextmenu", handleContextMenu);

        element?.addEventListener('paste', function(e:any){
            var text = e.clipboardData.getData('text/plain')
            document.execCommand('insertHTML', false, renderTags(text))
            e.preventDefault()
        });

        let oldUndoH = [...appState.undoHistory];
        let findRow = oldUndoH.find(undoH => undoH.id === row.id);

        if(findRow === undefined){
            appDispatch({
                type: 'ADD_HISTORY',
                payload: {
                    id: row.id,
                    history: e.target.innerHTML
                }
            })
        }
    }

    const iconArr = [ 
        // <Icons.EditIcon className="custom_icon" />,
        <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AP</Avatar>,
        <Icons.CheckCircleIcon className="color_success" />,
        <Icons.ErrorIcon color="secondary" />,
        <Icons.LockIcon />,
        <Icons.CheckCircleIcon color="primary" />,
        <Avatar className={`${classes.textStatus} transparent`} variant="square">92</Avatar>,
        <Avatar className={`${classes.textStatus} transparent`} variant="square">AT</Avatar>,
        <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar>,
        <Avatar className={`${classes.textStatus} bg_success`} variant="square">CM</Avatar>
    ];

    const getIconRandom = (index:any) => {
        let ind = index >= 9 ? index % 9 : index;
        let ramdomNo = Math.floor(ind)
        return iconArr[ramdomNo];
    };

      
    const [isColor,setColor]:any=useState([]);

     useEffect(()=>{
      var temp:any=[];
          for (let index = 0; index < appState.data.length; index++) {
              const element = appState.data[index];
              temp.push({'id':element.id,'propagation':true});
             }
       setColor(temp);
       return ;
     },[appState.data]);

    // console.log(' is ', isColor);


    function  onClickPropagationFlow(e:any,idx:any) {
 

      e['target']['style']['background']='secondary';

      

        let temp1 = isColor;

        let temp2:any =[];

        temp1.forEach((element:any) => {

         if(element.id===idx){
            let change=!element.propagation;
            element.propagation=change;
            temp2.push(element);
         }else{
            temp2.push(element);
         }
          
            
        });


        setColor(temp2);

        // temp.forEach(element => {
        //     if(element.id==)
        // });

    }



	return (
       
		<Box>  
            {showMenu ? 
            <Menu x={x} y={y} showMenu={showMenu} />
            : ''}
            <Paper className={classes.boxWrap} elevation={1}>
                <div id='parseTagBtn'></div>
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
                                {appState.data.map((row:ISegment,ind:any) => 
                                {
                                
                                    let flag=0;
                                    appState.data.forEach(element => 
                                        {
                                          if(element.s=== row.s)
                                           flag++;
                                        });

                                    

                                    return(
                                    <TableRow key={row.id} className={`${selected===row.id ? 'active':''}`}>
                                        <TableCell>
                                            <Box 
                                             display="flex" 
                                             justifyContent="space-between" 
                                             alignItems="baseline"
                                             >
                                                {row.id } 
                                                  {flag>1 && 
                                                     <IconButton
                                                      onClick={e=>onClickPropagationFlow(e,row.id)}>
                                                      <Icons.LinkOutlinedIcon color={ (isColor.length>0 && isColor[ind]['propagation']) ? "primary":"disabled"}  className="font_14" /> 
                                                     </IconButton> 
                                                  } 
                                            </Box>
                                        </TableCell>
                                        <TableCell id={"source-td"+row.id} >
                                            <div dangerouslySetInnerHTML={{ __html: renderTags(row.s)}} />
                                            <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.CheckRoundedIcon color="primary" />
                                                
                                                {/* {ind} */}
                                                {getIconRandom(ind)}
                                                

                                                {/* <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AT</Avatar>
                                                <Icons.EditIcon className="custom_icon" />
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
                                      
                                         <Markup  
                                          // className='editorjs'
                                           content={renderTags(row.t)}/>                        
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
                                )})}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
		</Box>
	);
}

export default React.memo(TranslationTable);