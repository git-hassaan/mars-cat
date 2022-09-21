import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Box,
  FormControl,
  RadioGroup,
  FormControlLabel,
  Radio,
  Typography,
  TextField,
  Button,
} from "@material-ui/core";
import { TabPanel } from "src/material-ui";
import * as Icons from "src/material-ui";
import useStyles from "./BottomBarStyles";
import { IAppState } from "src/interfaces";

interface IProps {
  value: string;
  flag: string;
  text: string;
  setFlag: Function;
  setText: Function;
  appState: IAppState;
}

const SearchTab = ({
  value,
  flag,
  text,
  setFlag,
  setText,
  appState,
}: IProps) => {
  const classes = useStyles();
  const [type, setType] = React.useState("1");

  const handleChange = (event: any) => {
    setText(event.target.value);
    // setType(event.target.value);
  };
  const handleRadio = (event: any) => {
    if (event.target.value === "1") {
      setFlag("s");
    } else {
      setFlag("t");
    }
    setText(text);
    setType(event.target.value);
  };

  return (
    <TabPanel value={value} index="search">
      <>
        <Box className={classes.typeRadioWrap} mb={2}>
          <FormControl>
            <RadioGroup
              name="type"
              value={type}
              onChange={(e) => handleRadio(e)}
            >
              <FormControlLabel
                value="1"
                control={<Radio checked={flag === "s"} />}
                label="原文"
              />
              <FormControlLabel
                value="2"
                control={<Radio checked={flag === "t"} />}
                label="译文"
              />
            </RadioGroup>
          </FormControl>
          <TextField
            variant="outlined"
            size="small"
            placeholder="Text"
            value={text}
            onChange={(e) => handleChange(e)}
          />
          <Button
            className={classes.searchBtn}
            size="small"
            variant="contained"
            color="primary"
            disableElevation
          >
            Search
          </Button>
        </Box>
        <TableContainer>
          <Table className={classes.searchTable}>
            <TableBody>
              <TableRow>
                <TableCell>1</TableCell>
                <TableCell>
                  <Typography>
                    Ken Schwaber & Jeff Sutherland There is a righteous me in
                    the five regular meetings, and the material is better than
                    caring for a garden.
                  </Typography>
                  <Box mt={0.5}>
                    <Box
                      display="inline-block"
                      fontSize={11}
                      mr={2}
                      color="#858585"
                    >
                      <Icons.PersonIcon className={classes.infoSmIcon} />{" "}
                      自己的用户名
                    </Box>
                    <Box
                      display="inline-block"
                      fontSize={11}
                      mr={2}
                      color="#858585"
                    >
                      <Icons.CalendarTodayIcon className={classes.infoSmIcon} />{" "}
                      2021.07.13 11:20:43
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  肯·施瓦伯和杰夫·萨瑟 時五常會居有義我，物底比護愛一園
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>2</TableCell>
                <TableCell>
                  <Typography>
                    Ken Schwaber & Jeff Sutherland There is a righteous me in
                    the five regular meetings, and the material is better than
                    caring for a garden.
                  </Typography>
                  <Box mt={0.5}>
                    <Box
                      display="inline-block"
                      fontSize={11}
                      mr={2}
                      color="#858585"
                    >
                      <Icons.PersonIcon className={classes.infoSmIcon} />{" "}
                      自己的用户名
                    </Box>
                    <Box
                      display="inline-block"
                      fontSize={11}
                      mr={2}
                      color="#858585"
                    >
                      <Icons.CalendarTodayIcon className={classes.infoSmIcon} />{" "}
                      2021.07.13 11:20:43
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>
                  肯·施瓦伯和杰夫·萨瑟 時五常會居有義我，物底比護愛一園
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </TableContainer>
      </>
    </TabPanel>
  );
};

export default React.memo(SearchTab);
