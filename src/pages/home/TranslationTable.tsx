import React, { useEffect, useState } from "react";
import { Avatar,
    Box,
    Button,
    Checkbox,
    Divider,
    FormControlLabel,
    IconButton,
    Paper,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableRow,
    TextField,
    Tooltip 
} from "@material-ui/core";
import * as Icons from 'src/material-ui';
import useStyles from "./HomeStyles";
import { useRenderTags, useTrackChanges } from "src/helpers";
import { ISegment, IHistory } from "src/interfaces";

interface IProps{
    segmentData: ISegment[]
}

const TranslationTable = ({segmentData}:IProps) => {
	const classes = useStyles();
    const [caseSensitive, setCaseSensitive] = useState(false);
    // const [segmentData, setSegmentData] = useState<ISegment[]>(data.segments);
    const {renderTags} = useRenderTags();

    const handleCaseCheck = (event: React.ChangeEvent<HTMLInputElement>) => {
        setCaseSensitive(event.target.checked);
    };

    const handleRowClick = (row:ISegment) => {

    }


	return (
		<Box>
            <Paper className={classes.boxWrap} elevation={1}>
                <Box p={3} display="flex" justifyContent="space-between">
                    <Box className={classes.searchIcon} mr={2.75}>
                        <Icons.ListSearchIcon className="custom_icon" />
                    </Box>
                    <Box className={classes.fieldWrap} position="relative">
                        <TextField variant="outlined" size="small" placeholder="Original" />
                        <TextField variant="outlined" size="small" placeholder="Translation" />
                        <TextField variant="outlined" size="small" placeholder="Replace with" className={classes.replaceWithField} />
                        <Box position="absolute" bottom={0} right={-220}>
                            <Button size="small" variant="contained" color="primary" className={classes.replaceBtn} disableElevation>Replace</Button>
                            <Button size="small" variant="contained" color="primary" className={classes.replaceBtn} disableElevation>Replace All</Button>
                        </Box>
                    </Box>
                    <Box height={48} ml={3} mt={-1} display="flex">
                        <FormControlLabel
                            control={<Checkbox checked={caseSensitive} onChange={handleCaseCheck} name="caseSensitive" />}
                            label="Aa"
                        />
                        <Tooltip title="Up">
                            <IconButton>
                                <Icons.ArrowUpwardRoundedIcon />
                            </IconButton>
                        </Tooltip>
                        <Tooltip title="Down">
                            <IconButton>
                                <Icons.ArrowDownwardRoundedIcon />
                            </IconButton>
                        </Tooltip>
                        <IconButton>
                            <Icons.CachedRoundedIcon />
                        </IconButton>
                        <IconButton style={{width:48}}>
                            <Icons.CleanIcon className="custom_icon" />
                        </IconButton>
                    </Box>
                </Box>
                <Divider />
                <Box p={3}>
                    <TableContainer>
                        <Table className={`${classes.translationTable} custom-table`} aria-label="simple table">
                            <TableBody>
                                {segmentData.map((row:ISegment) => (
                                    <TableRow key={row.id} onClick={() => handleRowClick(row)}>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="baseline">
                                                {row.id} 
                                                <Icons.LinkOutlinedIcon color="primary" className="font_14" />
                                            </Box>
                                        </TableCell>
                                        <TableCell>
                                            <div dangerouslySetInnerHTML={{ __html: renderTags(row.s)}} />
                                            <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.CheckRoundedIcon color="primary" />
                                                <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AT</Avatar>
                                            </Box>
                                        </TableCell>
                                        <TableCell 
                                            id={"custom-editor"+row.id} 
                                            suppressContentEditableWarning={true} 
                                            contentEditable
                                        >
                                            <div dangerouslySetInnerHTML={{ __html: renderTags(row.t)}} />
                                        </TableCell>
                                        <TableCell>
                                            <Box display="flex" justifyContent="space-between" alignItems="center">
                                                <Icons.HelpOutlineRoundedIcon />
                                                <Icons.WarningIcon color="primary" />
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))}





                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">2 <Icons.LinkOutlinedIcon className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>中华人民共和国主席 习近平 <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} /></TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.EditIcon className="custom_icon" />
                                            <Avatar className={`${classes.textStatus} bg_secondary`} variant="square">AP</Avatar>
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">Xi Jinping, President of the People’s Republic of China</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpIcon className={classes.infoIconBlue} />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">3 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>女士们，先生们，朋友们： <Icons.LogoutIcon className={`${classes.sourceIcon} custom_icon`} /></TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.CheckCircleIcon className="color_success" />
                                            <Icons.ErrorIcon color="secondary" />
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">Ladies and Gentlemen, <del>F</del><ins>f</ins>riend</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpOutlineRoundedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">4 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>今天，我们在各国全力抗击新冠肺炎疫情的特殊背景下举行峰会，表明了各国通力合作、共克时艰、共谋发展的决心。</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.LockIcon />
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">This Summit takes place as countries are going all out to fight COVID-19. To meet at such an unusual moment shows our resolve to stand together in face of difficulties and pursue shared development through cooperation.</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.SmsOutlinedIcon className="clickable_icon" />
                                            <Icons.ReportProblemOutlinedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">5 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>中国－中东欧国家合作已经走过9年历程。</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.EditIcon className="custom_icon" />
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">It has been nine years since cooperation between China and Central and Eastern European countries (CEEC) started. <ins>Add something here</ins></TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpOutlineRoundedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">6 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>9年前，本着合作共赢、共谋发展的初心，怀着共同开创美好未来的决心，我们顺应时代潮流和发展大势，联合倡议建立中国－中东欧 国家合作机制，开启中国同中东欧国家关系发展新阶段。</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.EditIcon className="custom_icon" />
                                            <Avatar className={`${classes.textStatus} bg_success`} variant="square">CM</Avatar>
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true"><del>Nine years on,</del> with a commitment to win-win cooperation and common development and a resolve to create a better future together, we jointly initiated this cooperation mechanism between China and CEE countries, a decision that responded to the call of our times and the trend of development. China-CEEC relations have thus entered a new stage.</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpOutlineRoundedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">7 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>9年来，中国－中东欧国家合作经历了时间和国际形势复杂变化的考 验，形成了符合自身特点并为各方所接受的合作原则。</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.CheckCircleIcon color="primary" />
                                            <Avatar className={`${classes.textStatus} transparent`} variant="square">92</Avatar>
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">Nine years on, China-CEEC cooperation has stood the test of time and intricate changes in the international landscape. It has developed some principles that are reflective of its distinctive features and accepted by all parties.</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpOutlineRoundedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">5 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>中国－中东欧国家合作已经走过9年历程。</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.EditIcon className="custom_icon" />
                                            <Avatar className={`${classes.textStatus} transparent`} variant="square">AT</Avatar>
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">It has been nine years since cooperation between China and Central and Eastern European countries (CEEC) started. <ins>Add something here</ins></TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpOutlineRoundedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                                <TableRow>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="baseline">4 <Icons.LinkOutlinedIcon color="primary" className="font_14" /></Box>
                                    </TableCell>
                                    <TableCell>今天，我们在各国全力抗击新冠肺炎疫情的特殊背景下举行峰会，表明了各国通力合作、共克时艰、共谋发展的决心。</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.EditIcon className="custom_icon" />
                                            <Avatar className={`${classes.textStatus} bg_success`} variant="square">100</Avatar>
                                        </Box>
                                    </TableCell>
                                    <TableCell contentEditable="true">This Summit takes place as countries are going all out to fight COVID-19. To meet at such an unusual moment shows our resolve to stand together in face of difficulties and pursue shared development through cooperation.</TableCell>
                                    <TableCell>
                                        <Box display="flex" justifyContent="space-between" alignItems="center">
                                            <Icons.HelpOutlineRoundedIcon />
                                        </Box>
                                    </TableCell>
                                </TableRow>
                            
                            </TableBody>
                        </Table>
                    </TableContainer>
                </Box>
            </Paper>
		</Box>
	);
}

export default React.memo(TranslationTable);