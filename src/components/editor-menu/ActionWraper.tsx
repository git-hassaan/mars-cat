import React from 'react';
import { Card, CardContent, Button, Typography, ButtonGroup, MenuItem, Menu, Fade } from '@material-ui/core';
import MoreHorizIcon from '@material-ui/icons/MoreHoriz';
import useStyles from './EditorMenuStyles';

interface IButton{
    name:string, 
    icon:React.ReactNode,
    more:boolean,
    options?:string[]
}

interface IProps{
    actionButtons: IButton[]
}

const ActionWraper = ({actionButtons}:IProps) => {
    const classes = useStyles();
    const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  
    const handleClick = (event: React.MouseEvent<HTMLElement>, index:number) => {
        // @ts-ignore
        setAnchorEl({...anchorEl, [index]: event.currentTarget});
    };
  
    const handleClose = (index:number) => {
    // @ts-ignore
      setAnchorEl({...anchorEl, [index]:null});
    };


    return(
        <Card className={classes.actionWrap}>
            <CardContent>
                <ButtonGroup variant="outlined" color="default">
                    {actionButtons.map((item:IButton,index) => (
                        <>
                            <Button 
                                style={{padding:(actionButtons.length>1? (index==0?'8px 6px 10px 12px':'8px 10px 10px 6px'):'8px 12px 10px')}}
                                onClick={(e:React.MouseEvent<HTMLElement>) => handleClick(e,index)}
                            >
                                {item.icon}
                                <Typography variant="body2">{item.name}</Typography>
                                {item.more &&
                                    <MoreHorizIcon className={classes.actionIcon} />
                                }
                            </Button>
                            {/* @ts-ignore */}
                            {anchorEl && anchorEl[index] && item.options &&
                                <Menu
                                    id="UserMenu"
                                    className={classes.headerMenu}
                                    // @ts-ignore
                                    anchorEl={anchorEl[index]}
                                    keepMounted
                                    // @ts-ignore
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
                        </>
                    ))}
                </ButtonGroup>
            </CardContent>
        </Card>
    )
}

export default ActionWraper;