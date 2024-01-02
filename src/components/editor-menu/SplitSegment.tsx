import { Modal, Box, Typography, Button, TextField } from '@material-ui/core'
import React, { useState } from 'react'
import useStyles from './EditorMenuStyles';

export default function SplitSegment({ splitModalOpen, setSplitModalOpen }: any) {

    const classes = useStyles();
    const [sourceText, setSourceText] = useState("");
    const [splittedText, setSplittedText] = useState("");

    const closeModal = () => {
        setSplitModalOpen(false);
    };

    const handleSplit = () => {
        console.log("Split button clicked");
        console.log("Text from TextArea 1:", sourceText);
        console.log("Text from TextArea 2:", splittedText);
        // Add your split logic here
        // ...

        closeModal();
    };

    return (
        <Modal open={splitModalOpen} onClose={closeModal}>
            <Box className={classes.splitModal}>
                <Typography className={classes.splitModalTitle}>
                    Split Source Text
                </Typography>

                <Box className={classes.splitModalBody}>
                    <Box>
                        <Typography className={classes.splitHeading}>
                            Original Source
                        </Typography>

                        <TextField
                            className={classes.splitText}
                            placeholder="Cut text to split"
                            multiline
                            minRows={4}
                            variant="outlined"
                            onChange={(e) => setSourceText(e.target.value)}
                            value={sourceText}
                        />
                    </Box>
                    <Box mt={2}>
                        <Typography className={classes.splitHeading}>
                            Splitted Source
                        </Typography>


                        <TextField
                            className={classes.splitText}
                            placeholder="Paste text here"
                            multiline
                            minRows={4}
                            variant="outlined"
                            onChange={(e) => setSplittedText(e.target.value)}
                            value={splittedText}
                        />
                    </Box>
                </Box>

                <Box className={classes.splitModalFooter}>
                    <Button variant="contained" color="primary" onClick={handleSplit}>
                        Split
                    </Button>
                </Box>
            </Box>
        </Modal>)
}
