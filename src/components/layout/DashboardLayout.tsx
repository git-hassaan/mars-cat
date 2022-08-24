import React from "react";
import { Box, Grid } from "@material-ui/core";
import DashboardTable from "./DashboardTable";
import SegmentDataBox from "./SegmentDataBox";
// import CommentBox from "./CommentBox";
// import StyleGuideBox from "./StyleGuideBox";
// import QAReport from "./QAReport";
import { IAppState } from "src/interfaces";
interface IProps{
	appDispatch: Function,
	appState: IAppState
}
const DashboardLayout = ({ appDispatch, appState}:IProps) => {

	return (
		<Box mt={1.5}>
			<Grid container spacing={4}>
				<Grid item xs={8}>
                  
                    	<DashboardTable
						appState={appState}
						appDispatch={appDispatch} 
					    />
                   
                    s
			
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

export default React.memo(DashboardLayout);