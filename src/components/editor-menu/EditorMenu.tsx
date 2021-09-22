import React from 'react';
import { Box, Button, ButtonGroup, Card, CardContent } from '@material-ui/core';
import ActionWraper from './ActionWraper';
import ButtonsList from './ButtonsList';
import { IButton } from './Interfaces';
import useStyles from './EditorMenuStyles';

const EditorMenu = () => {
    const classes = useStyles();

    return(
        <Box>
            {ButtonsList.map((item) => (
                <>
                    {item.length>3 ?
                         <Card className={classes.actionWrap}>
                            <CardContent>
                                <ButtonGroup className={classes.buttonGroup} variant="outlined" color="default">
                                    {item.map((btn:IButton) => (
                                        <Button>
                                            {btn.icon}
                                        </Button>
                                    ))}
                                </ButtonGroup>
                            </CardContent>
                        </Card>:
                        <ActionWraper actionButtons={item} />
                    }
                </>
            ))}
        </Box>
    )
}

export default React.memo(EditorMenu);