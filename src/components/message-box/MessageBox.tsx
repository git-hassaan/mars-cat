import React from "react";
import { Box, Typography } from "@material-ui/core";
import * as Icons from 'src/material-ui';
import useStyles from "./MessageBoxStyles";



const msgData = [
    { 'id': 0, 'title': 'Cut', 'enable': 1, },
]

// id={val.id} date={val.date} message={val.message} user={val.user}

const MessageBox = ({ id, date, message, user }: any) => {
    const classes = useStyles();

    return (
        <Box className={classes.commentBoxWrap} minHeight={125} mb={3}>
            <Typography className="content" component={'span'}>{message}</Typography>
            <Box className="boxFooter" display="flex" alignItems="center" justifyContent="space-between" p={1}>
                <Box>
                    <Box display="inline-block" fontSize={11} mr={2} color="#858585"><Icons.CalendarTodayIcon className={classes.infoSmIcon} />{date}</Box>
                    <Box display="inline-block" fontSize={11} mr={2} color="#858585"><Icons.PersonIcon className={classes.infoSmIcon} />{user}</Box>
                </Box>
                <Box height={18}>
                    <Icons.CreateIcon className={`${classes.editIcon} clickable_icon`} />
                    <Icons.DeleteIcon className={`${classes.deleteIcon} clickable_icon`} />
                </Box>
            </Box>
        </Box>
    );
}

export default React.memo(MessageBox);