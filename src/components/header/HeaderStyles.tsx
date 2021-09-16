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
        }
    }),
);

export default useStyles;