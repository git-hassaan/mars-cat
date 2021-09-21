import React, { useState } from "react";
import { Box, Grid, Button } from "@material-ui/core";
import useStyles from "./HomeStyles";
import TranslationTable from "./TranslationTable";
import SegmentDataBox from "./SegmentDataBox";


function createData(name:any, calories:any, fat:any, carbs:any, protein:any) {
	return { name, calories, fat, carbs, protein };
}

function createData1(name:any, calories:any, fat:any) {
	return { name, calories, fat};
}
  
const rows = [
	createData('Frozen yoghurt', 159, 6.0, 24, 4.0),
	createData('Ice cream sandwich', 237, 9.0, 37, 4.3),
	createData('Eclair', 262, 16.0, 24, 6.0),
	createData('Cupcake', 305, 3.7, 67, 4.3),
	createData('Gingerbread', 356, 16.0, 49, 3.9),
];

const rows1 = [
	createData1('Frozen yoghurt', 159, 6.0),
	createData1('Ice cream sandwich', 237, 9.0),
	createData1('Eclair', 262, 16.0),
	createData1('Cupcake', 305, 3.7),
	createData1('Gingerbread', 356, 16.0),
];

const Home = () => {
	const classes = useStyles();

	return (
		<Box mt={1.5}>
			<Grid container spacing={4}>
				<Grid item xs={8}>
					<TranslationTable />
				</Grid>
				<Grid item xs={4}>
					<SegmentDataBox />
				</Grid>
			</Grid>
		</Box>
	);
}

export default React.memo(Home);