import React from "react";
import { Box, Typography, Avatar, Link } from "@material-ui/core";
import * as Icons from 'src/material-ui';
import useStyles from "./MessageBoxStyles";
import ReplyIcon from '@material-ui/icons/Reply';
import { useTranslation } from "react-i18next";

const MessageBox = ({ id, date, message, user, handleEdit, handleDelete, segId, handleReply, isReply, reply }: any) => {

    const classes = useStyles();

    const { t } = useTranslation();

    return (
        <Box className={classes.boxWrap}>
            <Box className={classes.commentBoxWrap} height={'auto'} mb={3}>
                <Typography className="content" component={'span'} dangerouslySetInnerHTML={{ __html: message.replace(/\n/g, '<br />') }} />                <Box className="boxFooter" display="flex" alignItems="center" justifyContent="space-between" p={1}>
                    <Box display={'flex'} alignItems={'center'}>
                        <Box fontSize={11} mr={2} color="#858585"><Icons.CalendarTodayIcon className={classes.infoSmIcon} />{date}</Box>
                        <Box fontSize={11} mr={2} color="#858585"><Icons.PersonIcon className={classes.infoSmIcon} />{user}</Box>
                        <Box display={'flex'}>
                            {segId != 0 ?
                                <>
                                    <Avatar className={`${classes.textStatus} transparent`} variant="square">Seg.</Avatar>
                                    <Box ml={1} fontSize={'12px'} display={'flex'} alignSelf={'center'} color={'#979797'}>{segId}</Box>
                                </>
                                : ''}
                        </Box>
                    </Box>
                    <Box height={18} display={'flex'} alignItems={'center'}>

                        <Icons.CreateIcon onClick={() => handleEdit(id)} className={`${classes.editIcon} clickable_icon`} />
                        <Icons.DeleteIcon onClick={() => handleDelete(id)} className={`${classes.deleteIcon} clickable_icon`} />
                        {isReply === 1 &&
                            <Link className={classes.replyLink} onClick={() => handleReply(id)}>
                                <ReplyIcon className={classes.transformIcon} fontSize="small" />
                                {t('common.reply')}
                            </Link>
                        }
                    </Box>
                </Box>
            </Box>


            {isReply === 1 && reply.length ?
                reply.map((item: any) =>
                    <Box className={classes.replyBoxWrap} height={'auto'} mb={3}>
                        <Typography className="content" component={'span'} dangerouslySetInnerHTML={{ __html: item.message.replace(/\n/g, '<br />') }} />                        <Box className="boxFooter" display="flex" alignItems="center" justifyContent="space-between" p={1}>
                            <Box display={'flex'} alignItems={'center'}>
                                <Box fontSize={11} mr={2} color="#858585"><Icons.CalendarTodayIcon className={classes.infoSmIcon} />{date}</Box>
                                <Box fontSize={11} mr={2} color="#858585"><Icons.PersonIcon className={classes.infoSmIcon} />{item.user}</Box>
                            </Box>
                        </Box>
                    </Box>
                )
                : ''}
        </Box>
    );
}

export default React.memo(MessageBox);