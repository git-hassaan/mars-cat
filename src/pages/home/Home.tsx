import React from "react";
import { Paper, Typography } from "@material-ui/core";

const Home = () => {
	return (
		<Paper style={{width:300,height:300,marginTop:24,marginLeft:24}} square>
			<Typography variant="h6">Hello</Typography>
		</Paper>
	);
}

export default Home;