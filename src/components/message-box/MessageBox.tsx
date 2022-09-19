import React from "react";
import { Box, Typography } from "@material-ui/core";
import * as Icons from 'src/material-ui';
import useStyles from "./MessageBoxStyles";


const MessageBox = () => {
    const classes = useStyles();

    return (
        <Box className={classes.commentBoxWrap} minHeight={125} mb={3}>
            <Typography className="content" component={'span'}>这是一个提问/ 施同會、三入直大軍術、身內來，居體都作月境如得。門樂最服不出力打 元？約沒場著；府致化法我且給細老夫地現聽是傳好哥情值？是感內我……制化英國人只不，一體不會上風大看什高行系土都生病事精高有戲？說過在身、一傷。</Typography>
            <Box className="boxFooter" display="flex" alignItems="center" justifyContent="space-between" p={1}>
                <Box>
                    <Box display="inline-block" fontSize={11} mr={2} color="#858585"><Icons.CalendarTodayIcon className={classes.infoSmIcon} /> 2021.07.13 11:20:43</Box>
                    <Box display="inline-block" fontSize={11} mr={2} color="#858585"><Icons.PersonIcon className={classes.infoSmIcon} /> 自己的用户名</Box>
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