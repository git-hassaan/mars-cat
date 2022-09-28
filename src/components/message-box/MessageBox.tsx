import React from "react";
import { Box, Typography, Avatar } from "@material-ui/core";
import * as Icons from 'src/material-ui';
import useStyles from "./MessageBoxStyles";

const MessageBox = ({ id, date, message, user, handleEdit, handleDelete, segId, executeScroll }: any) => {
    const classes = useStyles();

    return (
        <Box className={classes.commentBoxWrap} minHeight={125} mb={3}>
            <Typography className="content" component={'span'}>{message}</Typography>
            <Box className="boxFooter" display="flex" alignItems="center" justifyContent="space-between" p={1}>
                <Box display={'flex'} alignItems={'center'}>
                    <Box fontSize={11} mr={2} color="#858585"><Icons.CalendarTodayIcon className={classes.infoSmIcon} />{date}</Box>
                    <Box fontSize={11} mr={2} color="#858585"><Icons.PersonIcon className={classes.infoSmIcon} />{user}</Box>
                    <Box display={'flex'}>
                        {segId ?
                            <>
                                <Avatar className={`${classes.textStatus} transparent`} variant="square">Seg.</Avatar>
                                <Box ml={1} fontSize={'12px'} display={'flex'} alignSelf={'center'} color={'#979797'}>{segId}</Box>
                            </>
                            : ''}
                    </Box>
                </Box>
                <Box height={18}>
                    <Icons.CreateIcon onClick={() => { handleEdit(id); executeScroll() }} className={`${classes.editIcon} clickable_icon`} />
                    <Icons.DeleteIcon onClick={() => handleDelete(id)} className={`${classes.deleteIcon} clickable_icon`} />
                </Box>
            </Box>
        </Box>
    );
}

export default React.memo(MessageBox);