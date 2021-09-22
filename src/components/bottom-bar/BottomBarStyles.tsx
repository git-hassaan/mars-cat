import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        footerWrap:{
            '& .MuiAccordionSummary-root':{
                backgroundColor: 'rgb(166, 166, 166)',
                minHeight:'auto'
            },
            '& .MuiAccordionSummary-content':{
                margin: 0
            },
            '& .MuiAppBar-root':{
                backgroundColor: 'transparent',
                boxShadow: 'none !important'
            },
            '& .MuiTab-root':{
                color:'#fff'
            },
            '& .MuiTabs-indicator':{
                backgroundColor:'#fff'
            }
        }
    }),
);

export default useStyles;