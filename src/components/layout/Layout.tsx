import React, { useEffect, useState } from "react";
import { Box, Grid } from "@material-ui/core";
import TranslationTable from "./TranslationTable";
import SegmentDataBox from "./SegmentDataBox";
import { IAppState } from "src/interfaces";
import BottomBar from "src/components/bottom-bar/BottomBar";
import useStyles from "../../pages/home/HomeStyles";
import { useSelectedObj } from "src/routes/custom-hooks/SelectedObjContext";

interface IProps {
	appDispatch: Function,
	actionDispatch: Function,
	appState: IAppState,
	toggle: any,
	setToggle: Function,
	totalPages: any,
	currentPage: any,
	setcurretPage: any,
	tempPage: any,
	setTempPage: any,
	tbRowData: any,
	setTbRowData: any,
	headerData: any,
	rowsPerPage: any,
	setRowsPerPage: any,
	projectId: any,
	expanded: any,
	setExpanded: any,
	actionState: any,
	verify: any,
	fromEditorMenu: any,
	setFromEditorMenu: any,
	notConfirmed: any,
	setNotConfirmed: Function,
	setSearchedId: Function,
	fileProgress: any,
	preTranslateStatus: any,
	setPreTranslateStatus: any,
	tmInProgress: any,
	searchedId: any,
	GetFileProgress: any,
	preTranslationValue: any,
	recallTM: any
	setPretranslationValue: any,
	splitLimitAlert: any,
	setSplitLimitAlert: any,
	splitError: any,
	setSplitError: any,
	skipNextFocusUpdate: any,
	setSkipNextFocusUpdate: any,
}

const HomeLayout = ({ headerData, appDispatch, actionDispatch, appState, toggle, setToggle, totalPages,
	currentPage, tbRowData, setTbRowData, tempPage, setTempPage, setcurretPage, rowsPerPage,
	setRowsPerPage, projectId, expanded, setExpanded, actionState, verify, fromEditorMenu, setFromEditorMenu,
	notConfirmed, setNotConfirmed, setSearchedId, fileProgress, preTranslateStatus, setPreTranslateStatus, tmInProgress,
	searchedId, GetFileProgress, preTranslationValue, recallTM, setPretranslationValue, splitLimitAlert,
	setSplitLimitAlert, splitError, setSplitError, skipNextFocusUpdate, setSkipNextFocusUpdate }: IProps) => {

	const { selectedObj, handleSelect } = useSelectedObj();

	const [toggleTabs, setToggleTabs] = useState(false);

	const [isNumber, setIsNumber] = useState(false);

	const classes = useStyles({});

	useEffect(() => {
		// setTimeout(() => {
		appDispatch({ type: "SET_TRANSLATION_DATA_LOADING", payload: true });
		// }, 500);

		appDispatch({ type: "QUERY_EXECUTE_FILTERS", payload: true });
		appDispatch({ type: "UNSET_SELECTED", payload: handleSelect })
		setcurretPage(tempPage);

	}, [tempPage]);

	const getQueryParam = (parameterName: any) => {
		const urlSearchParams = new URLSearchParams(window.location.search);
		return urlSearchParams.get(parameterName);
	};

	const isReadOnly = getQueryParam('ro')

	return (
		<Box px={3}>
			<Grid container spacing={4}>
				<Grid item xs={12} style={{ padding: '16px 16px 0 16px', marginBottom: expanded ? '0' : '0' }}>

					{/*QE: {appState.searchFilters?.queryExecute?'true':'false'}*/}

					<TranslationTable
						fileProgress={fileProgress}
						appState={appState}
						appDispatch={appDispatch}
						actionDispatch={actionDispatch}
						toggle={toggle}
						setToggle={setToggle}
						//	totalPages={totalPages}
						currentPage={currentPage}
						setTbRowData={setTbRowData}
						headerData={headerData}
						setcurretPage={setcurretPage}
						rowsPerPage={rowsPerPage}
						setRowsPerPage={setRowsPerPage}
						projectId={projectId}
						setTempPage={setTempPage}
						actionState={actionState}
						//	fromEditorMenu={fromEditorMenu}
						//		setFromEditorMenu={setFromEditorMenu}
						notConfirmed={notConfirmed}
						setNotConfirmed={setNotConfirmed}
						setSearchedId={setSearchedId}
						expanded={expanded}
						preTranslateStatus={preTranslateStatus}
						setPreTranslateStatus={setPreTranslateStatus}
						progressData={tmInProgress}
						searchedId={searchedId}
						GetFileProgress={GetFileProgress}
						toggleTabs={toggleTabs}
						setToggleTabs={setToggleTabs}
						isNumber={isNumber}
						setIsNumber={setIsNumber}
						preTranslationValue={preTranslationValue}
						setPretranslationValue={setPretranslationValue}
						splitLimitAlert={splitLimitAlert}
						setSplitLimitAlert={setSplitLimitAlert}
						splitError={splitError}
						setSplitError={setSplitError}
						skipNextFocusUpdate={skipNextFocusUpdate}
						setSkipNextFocusUpdate={setSkipNextFocusUpdate}
					/>

				</Grid>

				{/* <Grid item xs={4} style={{ padding: '16px 16px 0 16px' }}>
					<SegmentDataBox
						appDispatch={appDispatch}
						appState={appState}
						toggle={toggle}
						setToggle={setToggle}
						tbRowData={tbRowData}
						headerData={headerData}
						actionState={actionState}
					/>
					
				</Grid> */}

				<Grid item xs={12} className={classes.bottomGrid} style={{
					bottom: 0,
					position: 'fixed',
					left: 0,
					right: 0,
				}}>
					{appState.selectedService.isAssigned === 1 || (appState.selectedService.isAssigned === 0 && isReadOnly === "0") ?
						<BottomBar
							appState={appState}
							appDispatch={appDispatch}
							expanded={expanded}
							setExpanded={setExpanded}
							headerData={headerData}
							verify={verify}
							setcurretPage={setcurretPage}
							setTempPage={setTempPage}
							setSearchedId={setSearchedId}
							currentPage={currentPage}
							totalPages={totalPages}
							rowsPerPage={rowsPerPage}
							setRowsPerPage={setRowsPerPage}
							tbRowData={tbRowData}
							actionState={actionState}
							toggle={toggle}
							setToggle={setToggle}
							toggleTabs={toggleTabs}
							isNumber={isNumber}
							setIsNumber={setIsNumber}
							recallTM={recallTM}
						/>
						: ''}
				</Grid>
			</Grid>
		</Box>
	);
}

export default React.memo(HomeLayout);