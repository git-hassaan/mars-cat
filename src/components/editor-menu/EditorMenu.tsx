import React from 'react';
import useStyles from './EditorMenuStyles';
import { Box } from '@material-ui/core';
import ActionWraper from './ActionWraper';
import ButtonsList from './ButtonsList';

const EditorMenu = () => {
    const classes = useStyles();

    return(
        <Box>
            {ButtonsList.map((item) => (
                <ActionWraper actionButtons={item} />
            ))}
        </Box>
    )
}

export default React.memo(EditorMenu);