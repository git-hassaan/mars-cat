import React from "react";
import { Box, Grid } from "@material-ui/core";
import TranslationTable from "./TranslationTable";
import SegmentDataBox from "./SegmentDataBox";
import { IAppState } from "src/interfaces";

interface IProps {
	appDispatch: Function,
	appState: IAppState,
	toggle: any,
	setToggle: Function,
	totalPages: any,
	currentPage: any,
	handlePage: any,
	tbRowData: any,
	setTbRowData: any,
}

const HomeLayout = ({ appDispatch, appState, toggle, setToggle, totalPages, currentPage, handlePage, tbRowData, setTbRowData }: IProps) => {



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
						setTbRowData={setTbRowData}
					/>
				</Grid>
				<Grid item xs={4}>
					<SegmentDataBox
						selectedRow={appState.selectedRow}
						appDispatch={appDispatch}
						toggle={toggle}
						setToggle={setToggle}
						tbRowData={tbRowData}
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