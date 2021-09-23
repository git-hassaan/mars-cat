import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        commentBoxWrap:{
            border: '1px solid #E5E5E5',
            borderRadius: 4,
            '& .content':{
                fontSize:13,
                lineHeight: '22px',
                padding:'13px 16px',
            },
            '& .boxFooter':{
                borderTop: '1px solid #E5E5E5',
                backgroundColor: '#FCFCFC',
                borderRadius: '0 0 4px 4px'
            }
        },
        infoSmIcon:{
            fontSize: '16px !important',
            color: '#0000004D',
            marginBottom: -3,
            marginRight: 2
        }
    }),
);

export default useStyles;