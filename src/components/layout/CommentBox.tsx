import React from "react";
import { Box, Button, Divider, Paper, TextField, Typography } from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";
import { MessageBox } from "src/components";


const CommentBox = () => {
    const classes = useStyles();

    return (
        <Box height="100%">
            <Paper className={classes.boxWrap} elevation={1}>
                <Box px={3} py={2.25}>
                    <Box mb={1} display="flex" justifyContent="space-between">
                        <Typography component={'span'} className={classes.boxTitle}>Comments</Typography>
                    </Box>
                    <Box>
                        <TextField
                            className={classes.queryField}
                            label="Enter your comments"
                            multiline
                            minRows={6}

                            style={{ width: '100%' }}
                            //  
                            variant="outlined"
                        />
                        <Button size="small" variant="contained" color="primary" className={classes.addQueryBtn} disableElevation={true}>确定</Button>
                    </Box>
                    <Box py={4}>
                        <Divider />
                    </Box>
                    {[0, 1].map(() => (
                        <MessageBox />
                    ))}
                </Box>
            </Paper>
        </Box>
    );
}

export default React.memo(CommentBox);