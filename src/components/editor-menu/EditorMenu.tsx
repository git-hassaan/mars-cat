import React from 'react';
import { Box, Button, ButtonGroup, Card, CardContent } from '@material-ui/core';
import ActionWraper from './ActionWraper';
import ButtonsList from './ButtonsList';
import { IButton } from './Interfaces';
import useStyles from './EditorMenuStyles';

const editorMethods:any = {
    exec: (val:string) => {
        document.execCommand(val);
    }
}

const EditorMenu = () => {
    const classes = useStyles();

    const handleClick = (val:string|undefined) => {
        if(val){
            editorMethods.exec(val);
        }
    }

    return(
        <Box>
            {ButtonsList.map((item) => (
                <>
                    {item.length>3 ?
                         <Card className={classes.actionWrap}>
                            <CardContent>
                                <ButtonGroup className={classes.buttonGroup} variant="outlined" color="default">
                                    {item.map((btn:IButton) => (
                                        <Button onClick={() => handleClick(btn.type)}>
                                            {btn.icon}
                                        </Button>
                                    ))}
                                </ButtonGroup>
                            </CardContent>
                        </Card>:
                        <ActionWraper actionButtons={item} btnClick={handleClick} />
                    }
                </>
            ))}
        </Box>
    )
}

export default React.memo(EditorMenu);