import React, { useEffect } from 'react';
import { Box, Button, ButtonGroup, Card, CardContent } from '@material-ui/core';
import ActionWraper from './ActionWraper';
import ButtonsList from './ButtonsList';
import { IButton } from './Interfaces';
import useStyles from './EditorMenuStyles';
import { ISegment } from 'src/interfaces';
import { useTrackChanges } from 'src/helpers';

// const editorMethods:any = {
//     exec: (val:string) => {
//         document.execCommand(val);
//     }
// }
interface IProps{
    segmentData: ISegment[]
}

const EditorMenu = ({segmentData}:IProps) => {
    const classes = useStyles();
    const {trackChanges} = useTrackChanges();

    const handleClick = (val:string|undefined) => {
        // if(val){
        //     editorMethods.exec(val);
        // }
    }

    useEffect(() => {
        segmentData.forEach((el:ISegment) => {
            let row = document.getElementById('custom-editor'+el.id);
            row?.addEventListener('beforeinput', trackChanges);
        });
    },[])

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