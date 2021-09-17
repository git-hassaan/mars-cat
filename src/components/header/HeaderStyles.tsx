import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        header:{
            '& .MuiToolbar-root': {
                justifyContent: 'space-between'
            }
        },
        logoDivider:{
            borderLeft: '1px solid #E5E5E5',
        },
        headerMenu:{
            marginTop: 36,
            marginLeft: 40,
            '& .MuiListItem-root':{
                fontSize: '13px !important',
                padding: '10px 16px',
                '& svg':{
                    fontSize: 15,
                    marginRight: 4
                }
            }
        },
        progressTextStyle:{
            fontSize: 13,
            marginBottom: 2
        }
    }),
);

export default useStyles;