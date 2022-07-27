import React,{useEffect} from 'react';
import { Card, CardContent, Button, Typography, ButtonGroup, MenuItem, Menu, Fade, Box } from '@material-ui/core';
import { ArrowDropDownIcon } from 'src/material-ui';
import { IButton, Options } from './Interfaces';
import { IAppState } from 'src/interfaces';
import useStyles from './EditorMenuStyles';
import { IState } from './ActionReducer';
import { isTemplateExpression } from 'typescript';


interface IProps{
    actionButtons: IButton[],
    appState: IAppState,
    actionState: IState,
    btnClick:Function,
    actionDispatch: Function
}
interface IAnchor{
    [x: number]: Element | ((element: Element) => Element) | null | undefined;
}

const ActionWraper = ({actionButtons, btnClick, actionDispatch, appState, actionState}:IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<IAnchor>();

    useEffect(()=>{
     // require('../../components/marsEditor/editorCode');
    },[]);

  
    const handleClick = (event: React.MouseEvent<HTMLElement>, index:number, val:string|undefined) => {
        if (val ){
            btnClick(val);
         
        }
        setAnchorEl({...anchorEl, [index]: event.currentTarget});
    
    };
  
    const handleClose = (index:number) => {
      setAnchorEl({...anchorEl, [index]:null});
    };

    const handleMenuClick = (index:number, type:string) => {
        handleClose(index);
        if(type==="CONFIRM"){
            alert("Confirm Segment (Ctrl+Enter)")
        }
        else if(type==="CONFIRM_CURRENT"){
            alert("Confirm Segments of Current Page")
        }
        else if(type==="COPY"){
            alert("Copy Source to Target (Ctrl+I)")
        }
        else if(type==="COPY_ALL"){
            alert("Copy all Source to Target of Current Page")
        }
        else if(type==="CLEAR"){
            alert("Clear Translation (Ctrl+D)")
        }
        else if(type==="CLEAR_ALL"){
            alert("Clear all Translation of Current Page")
        }
        else if(type==="TRANSLATE_SEGMENT"){
            alert("Translate this Segment")
        }
        else if(type==="TRANSLATE_ALL"){
            alert("Translate all Segments")
        }
        else{
        console.log('click')}
        actionDispatch({
            type: type,
            payload: appState
        })
    }

    return(
        <Card className={classes.actionWrap}>
            <CardContent>
                <ButtonGroup variant="outlined" color="default">
                    {actionButtons.map((item:IButton,index) => (
                        <Box>
                            <Button id={item.type==="WHITE_SPACES"? "toggleSpace": 'actionWraper-'+index.toString()}
                                disableTouchRipple
                                className={`
                                    ${(actionButtons.length>1? (index===0?classes.firstBtn:classes.secondBtn):classes.singleBtn)}
                                    ${(item.type==="WHITE_SPACES" && appState.showWhiteSpace)?classes.activeBtn:''}
                                    ${(item.type==="SHOW_CODE" && appState.showCode)?classes.activeBtn:''}
                                    ${(item.type==="TRACK_CHANGES" && actionState.trackChanges)?classes.activeBtn:''}
                                `}
                                onClick={(e:React.MouseEvent<HTMLElement>) => handleClick(e,index,item.type)}
                            >
                                {item.icon} 
                                <Typography variant="body2">{item.name}</Typography>
                                {item.options &&
                                    <ArrowDropDownIcon className={classes.actionIcon} />
                                }
                             
                            </Button>


                            {
                            // item.type==='WHITE_SPACES' &&(
                            //     <>
                            //     <Button id='toggleSpace'
                            //    // onClick={(e:React.MouseEvent<HTMLElement>) => toggleSpaceEvent(e,index,item.type)} // 
                            //     >toggleSpace</Button>
                            //     <Button id='parseTagBtn'
                            //     >Pars Tag</Button>
                            //     <Button id='convertTagBtn'
                            //      >Convert Tag</Button>
                            //     </>
                            // )
                            }


                         
                            {anchorEl && item.options &&
                                <Menu
                                    id="UserMenu"
                                    className={classes.headerMenu}
                                    anchorEl={anchorEl[index]}
                                    keepMounted
                                    open={Boolean(anchorEl[index])}
                                    onClose={() => handleClose(index)}
                                    TransitionComponent={Fade}
                                    anchorOrigin={{
                                        vertical: 'bottom',
                                        horizontal: 'left',
                                    }}
                                    transformOrigin={{
                                        vertical: 'top',
                                        horizontal: 'left',
                                    }}
                                    PaperProps={{
                                        style: {
                                            minWidth: 200,
                                        },
                                    }}
                                >
                                    {item.options.map((option:Options) => (
                                        <MenuItem onClick={() => handleMenuClick(index, option.type)}>{option.name}</MenuItem>
                                    ))}
                                </Menu>
                            }
                        </Box>
                    ))}
                   
                </ButtonGroup>
            </CardContent>
        </Card>
    )
}

export default React.memo(ActionWraper);