import { Box, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button, Divider } from '@material-ui/core'
import { t } from 'i18next'
import useStyles from 'src/pages/home/HomeStyles';

const ConfirmationDialogue = ({ showConfirmModal, title, message, handleYes, handleNo }: any) => {
    const classes = useStyles();
    return (
        <Dialog
            open={showConfirmModal}
            onClose={handleNo}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            classes={{ paper: classes.paper }}
            className={classes.dialogBoxWrap}
            BackdropProps={{
                style: { backgroundColor: 'transparent', boxShadow: 'none' }
            }}
        >
            <DialogTitle className={classes.dialogTitle} id="alert-dialog-title" >
                {title}
            </DialogTitle>
            <DialogContent className={classes.dialogContent} >
                <DialogContentText id="alert-dialog-description">
                    {message}
                </DialogContentText>
            </DialogContent>
            <Box sx={{ paddingTop: 8 }}>
                <DialogActions className={classes.dialogActions} >
                    <Button
                        onClick={() => handleYes()}
                        color="primary"
                        variant="contained"
                        autoFocus
                    >
                        {t('verify.yes')}
                    </Button>
                    <Button onClick={handleNo} autoFocus>
                        {t('qa.no')}
                    </Button>
                </DialogActions>
            </Box>
        </Dialog>
    )
}

export default ConfirmationDialogue