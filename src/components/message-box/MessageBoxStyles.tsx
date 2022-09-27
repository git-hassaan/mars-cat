import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        commentBoxWrap: {
            border: '1px solid #E5E5E5',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'space-between',
            borderRadius: 4,
            '& .content': {
                fontSize: 13,
                lineHeight: '22px',
                padding: '13px 16px',
            },
            '& .boxFooter': {
                borderTop: '1px solid #E5E5E5',
                backgroundColor: theme.palette.grey[50],
                borderRadius: '0 0 4px 4px'
            }
        },
        infoSmIcon: {
            fontSize: '16px !important',
            color: theme.palette.grey[400],
            marginBottom: -3,
            marginRight: 2
        },
        editIcon: {
            fontSize: 16,
            marginRight: 8
        },
        deleteIcon: {
            fontSize: 16
        },
        textStatus: {
            fontSize: '12px !important',
            width: 'auto !important',
            height: 'auto !important',
            display: 'inline-block !important',
            padding: '3px 5px',
            borderRadius: '2px !important',
            '&.transparent': {
                backgroundColor: '#bdbdbd !important',
                color: '#ffffff',
                border: '1px solid #C4C4C4'
            },
        }
    }),
);

export default useStyles;