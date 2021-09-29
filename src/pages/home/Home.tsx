import React from "react";
import { Box, Grid } from "@material-ui/core";
import TranslationTable from "./TranslationTable";
import SegmentDataBox from "./SegmentDataBox";
import CommentBox from "./CommentBox";
import StyleGuideBox from "./StyleGuideBox";
import QAReport from "./QAReport";
import { IManageHistory, ISegment } from "src/interfaces";

interface IProps{
	segmentData: ISegment[],
	dispatchHistory: Function,
	historyState: IManageHistory
}

const Home = ({segmentData, dispatchHistory, historyState}:IProps) => {

	return (
		<Box mt={1.5}>
			<Grid container spacing={4}>
				<Grid item xs={8}>
					<TranslationTable
						historyState={historyState}
						segmentData={segmentData} 
						dispatchHistory={dispatchHistory} 
					/>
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