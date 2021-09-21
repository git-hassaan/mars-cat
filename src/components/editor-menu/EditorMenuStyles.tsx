import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        actionWrap:{
            minWidth: 70,
            height: 70,
            display: 'inline-block',
            marginRight: 16,
            '& .MuiButtonGroup-root':{
                height: 70,
            },
            '& .MuiCardContent-root':{
                padding: '0 !important',
                '& .MuiButton-root':{
                    border: 'none',
                    minWidth: 'auto',
                    '& .MuiButton-label':{
                        display: 'flex',
                        flexDirection: 'column',
                        '& p':{
                            fontSize: 12,
                            minWidth: 46,
                            maxWidth: 71
                        },
                        '& svg':{
                            fontSize: 20,
                        }
                    }
                }
            },
        },
        actionIcon:{
            fontSize: 15,
            marginTop: -6,
        },
        headerMenu:{
            marginTop: 63,
            marginLeft: 40,
            '& .MuiPaper-root':{
                filter: 'drop-shadow(0px 2px 6px rgba(0, 0, 0, 0.2))',
                boxShadow:'none'
            },
            '& .MuiListItem-root':{
                fontSize: '13px !important',
                padding: '10px 16px',
                '& svg':{
                    fontSize: 15,
                    marginRight: 4
                }
            }
        },
    }),
);

export default useStyles;