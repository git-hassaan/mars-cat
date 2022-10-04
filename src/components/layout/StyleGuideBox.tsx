import React from "react";
import { Box, IconButton, Paper, Typography } from "@material-ui/core";
import useStyles from "../../pages/home/HomeStyles";
import { GetAppIcon } from "src/material-ui";


const StyleGuideBox = () => {
    const classes = useStyles();

    return (
        <Box height="100%">
            <Paper className={classes.boxWrap} elevation={1}>
                <Box px={3} py={2.25}>
                    <Box mb={1} display="flex" justifyContent="space-between">
                        <Typography component={'span'} className={classes.boxTitle}>Style Guide</Typography>
                    </Box>
                    <Box className={classes.pdfWraper}>
                        <img src="assets/images/pdf-preview.jpg" />
                    </Box>
                    <Box className={classes.pdfListWrap} mt={3}>
                        <Typography component={'span'}>Style Guide.doc <IconButton><GetAppIcon /></IconButton></Typography>
                        <Typography component={'span'}>Style Guide.doc <IconButton><GetAppIcon /></IconButton></Typography>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
}

export default React.memo(StyleGuideBox);