import React from "react";
import { Box, Grid } from "@material-ui/core";
import useStyles from "./HomeStyles";
import TranslationTable from "./TranslationTable";
import SegmentDataBox from "./SegmentDataBox";
import CommentBox from "./CommentBox";
import StyleGuideBox from "./StyleGuideBox";
import QAReport from "./QAReport";
import { ISegment } from "src/interfaces";

interface IProps{
	segmentData: ISegment[]
}

const Home = ({segmentData}:IProps) => {
	const classes = useStyles();

	return (
		<Box mt={1.5}>
			<Grid container spacing={4}>
				<Grid item xs={8}>
					<TranslationTable segmentData={segmentData} />
				</Grid>
				<Grid item xs={4}>
					<SegmentDataBox />
					{/* <CommentBox /> */}
					{/* <StyleGuideBox /> */}
					{/* <QAReport /> */}
				</Grid>
			</Grid>
		</Box>
	);
}

export default React.memo(Home);