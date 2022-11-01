import React, { useState } from "react";
import { Box, Grid } from "@material-ui/core";
import TranslationTable from "./TranslationTable";
import SegmentDataBox from "./SegmentDataBox";
// import CommentBox from "./CommentBox";
// import StyleGuideBox from "./StyleGuideBox";
// import QAReport from "./QAReport";
import { IAppState } from "src/interfaces";

interface IProps {
	appDispatch: Function,
	appState: IAppState,
	toggle: any,
	setToggle: Function,
	totalPages: any,
	currentPage: any,
	handlePage: any,
}

const HomeLayout = ({ appDispatch, appState, toggle, setToggle, totalPages, currentPage, handlePage }: IProps) => {



	return (
		<Box mt={1.5}>
			<Grid container spacing={4}>
				<Grid item xs={8}>
					<TranslationTable
						appState={appState}
						appDispatch={appDispatch}
						toggle={toggle}
						setToggle={setToggle}
						totalPages={totalPages}
						currentPage={currentPage}
						handlePage={handlePage}
					/>
				</Grid>
				<Grid item xs={4}>
					<SegmentDataBox
						selectedRow={appState.selectedRow}
						appDispatch={appDispatch}
						toggle={toggle}
						setToggle={setToggle}
					/>
					{/* <CommentBox /> */}
					{/* <StyleGuideBox /> */}
					{/* <QAReport /> */}
				</Grid>
			</Grid>
		</Box>
	);
}

export default React.memo(HomeLayout);