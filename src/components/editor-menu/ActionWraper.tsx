import React from 'react';
import { Card, CardContent, Button, Typography, ButtonGroup, MenuItem, Menu, Fade, Box } from '@material-ui/core';
import { ArrowDropDownIcon } from 'src/material-ui';
import { IButton } from './Interfaces';
import useStyles from './EditorMenuStyles';

interface IProps{
    actionButtons: IButton[],
    btnClick:Function
}
interface IAnchor{
    [x: number]: Element | ((element: Element) => Element) | null | undefined;
}

const ActionWraper = ({actionButtons, btnClick}:IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<IAnchor>();
  
    const handleClick = (event: React.MouseEvent<HTMLElement>, index:number, val:string|undefined) => {
        if(val){
            btnClick(val);
        }
        setAnchorEl({...anchorEl, [index]: event.currentTarget});
    };
  
    const handleClose = (index:number) => {
      setAnchorEl({...anchorEl, [index]:null});
    };


    return(
        <Card className={classes.actionWrap}>
            <CardContent>
                <ButtonGroup variant="outlined" color="default">
                    {actionButtons.map((item:IButton,index) => (
                        <Box>
                            <Button 
                                disableTouchRipple
                                className={`${(actionButtons.length>1? (index===0?classes.firstBtn:classes.secondBtn):classes.singleBtn)}`}
                                onClick={(e:React.MouseEvent<HTMLElement>) => handleClick(e,index,item.type)}
                            >
                                {item.icon}
                                <Typography variant="body2">{item.name}</Typography>
                                {item.options &&
                                    <ArrowDropDownIcon className={classes.actionIcon} />
                                }
                            </Button>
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
                                    {item.options.map((option:string) => (
                                        <MenuItem onClick={() => handleClose(index)}>{option}</MenuItem>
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