import React, { useEffect, useReducer, useState } from "react";

import {
  AppBar,
  Box,
  Button,
  Divider,
  Paper,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableRow,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@material-ui/core";
import { TabPanel, a11yProps } from "src/material-ui";
import * as Icons from "src/material-ui";
import useStyles from "../../pages/home/HomeStyles";
import { MessageBox } from "src/components";
import { IAppState, ISegment } from "src/interfaces";

interface IProps {
  appState: IAppState;
  appDispatch: Function;
}
const SegmentDataBox = ({ appState, appDispatch }: IProps) => {
  const classes = useStyles();
  const [value, setValue] = useState("tm");
  const [state, setState] = useState([
    {
      from: "TM name",
      contributer: "Translator's name",
      lastModified: "2021-06-17 10:23:20",
      data: [
        {
          esource: "凝心聚力，继往开来 携手共谱合作新篇章",
          status: "100%",
          target:
            "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
        },
        {
          esource: "凝心聚力，继往开来 携手共谱合作新篇章",
          status: "101%",
          target:
            "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
        },
        {
          esource: "凝心聚力，继往开来 携手共谱合作新篇章",
          status: "80%",
          target:
            "Keeping up the Momentum and Working Together for a New Chapter in China-CEEC Cooperation",
        },
      ],
    },
  ]);

  useEffect(() => {
    appState.segmentData = state;
  }, []);

  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////
  /////////////////////////////////////////          MAIN WORK           ///////////////////////////////////////////
  //////////////////////////////////////////////////////////////////////////////////////////////////////////////////

  const handleChange = (event: React.ChangeEvent<{}>, newValue: string) => {
    setValue(newValue);
  };
  const handleClick = (id: any) => {
    const data = document.getElementById("r" + id)?.textContent;
    if (id !== 0) {
      appDispatch({
        type: "TM",
        payload: [id, data],
      });
    } else {
      console.log("id: ", id);
    }
  };
  return (
    <Box height="100%">
      <Paper className={classes.boxWrap} elevation={1}>
        <Box p={3}>
          <AppBar
            className={classes.segmentTabBar}
            position="static"
            color="default"
          >
            <Tabs
              indicatorColor="primary"
              textColor="primary"
              value={value}
              onChange={handleChange}
            >
              <Tab
                value="tm"
                label={
                  <Box
                    color="#00000099"
                    fontSize="14px"
                    fontFamily="Roboto Medium"
                  >
                    TM
                  </Box>
                }
                wrapped
                {...a11yProps("tm")}
              />
              <Tab
                value="tb"
                label={
                  <Box
                    color="#00000099"
                    fontSize="14px"
                    fontFamily="Roboto Medium"
                  >
                    TB
                  </Box>
                }
                {...a11yProps("tb")}
              />
              <Tab
                value="query"
                label={
                  <Box
                    color="#00000099"
                    fontSize="14px"
                    fontFamily="Roboto Medium"
                  >
                    QUERY LOG
                  </Box>
                }
                {...a11yProps("query")}
              />
              <Tab
                value="mt"
                label={
                  <Box
                    color="#00000099"
                    fontSize="14px"
                    fontFamily="Roboto Medium"
                  >
                    MACHINE TRANSLATION
                  </Box>
                }
                {...a11yProps("mt")}
              />
            </Tabs>
          </AppBar>
          <TabPanel value={value} index="tm">
            <>
              <TableContainer>
                <Table>
                  <TableBody>
                    <TableRow onClick={() => handleClick(1)}>
                      <TableCell style={{ width: "42%" }}>
                        凝心聚力，继往开来 携手共谱合作新篇章
                      </TableCell>
                      <TableCell align="center" style={{ minWidth: 60 }}>
                        100%
                      </TableCell>
                      <TableCell id="r1">
                        Keeping up the Momentum and Working Together for a New
                        Chapter in China-CEEC Cooperation
                      </TableCell>
                    </TableRow>
                    <TableRow onClick={() => handleClick(2)}>
                      <TableCell>
                        凝心聚力，继往开来 携手共谱合作新篇章
                      </TableCell>
                      <TableCell align="center" style={{ minWidth: 60 }}>
                        101%
                      </TableCell>
                      <TableCell id="r2">
                        Keeping up the Momentum and Working Together for a New
                        Chapter in China-CEEC Cooperation
                      </TableCell>
                    </TableRow>
                    <TableRow onClick={() => handleClick(3)}>
                      <TableCell>
                        凝心聚力，继往开来 携手共谱合作新篇章
                      </TableCell>
                      <TableCell align="center" style={{ minWidth: 60 }}>
                        80%
                      </TableCell>
                      <TableCell id="r3">
                        Keeping up the Momentum and Working Together for a New
                        Chapter in China-CEEC Cooperation
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Box fontSize={12} mt={1.5}>
                <Box>From：TM name</Box>
                <Box mt={0.5}>Contributor：Translator's name</Box>
                <Box mt={0.5}>Last Modified：2021-06-17 10:23:20</Box>
              </Box>
            </>
          </TabPanel>
          <TabPanel value={value} index="tb">
            <>
              <Box
                className={classes.tbFields}
                display="flex"
                justifyContent="space-between"
                position="relative"
                mb={2}
              >
                <Box
                  width="calc(100% - 72px)"
                  display="flex"
                  justifyContent="space-between"
                >
                  <TextField
                    variant="outlined"
                    size="small"
                    placeholder="Source Term"
                  />
                  <TextField
                    variant="outlined"
                    size="small"
                    placeholder="Source Term"
                  />
                </Box>
                <Button
                  size="small"
                  variant="contained"
                  color="primary"
                  disableElevation
                >
                  Add
                </Button>
              </Box>
              <TableContainer>
                <Table>
                  <TableBody>
                    <TableRow onClick={() => handleClick(4)}>
                      <TableCell style={{ width: "42%" }}>
                        中华人民共和国主席
                      </TableCell>
                      <TableCell align="center" style={{ minWidth: 60 }}>
                        TB
                      </TableCell>
                      <TableCell id="r4">
                        President of the People’s Republic of China
                      </TableCell>
                    </TableRow>
                    <TableRow onClick={() => handleClick(5)}>
                      <TableCell>习近平</TableCell>
                      <TableCell align="center" style={{ minWidth: 60 }}>
                        100%
                      </TableCell>
                      <TableCell id="r5">Xi Jinping</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Box fontSize={12} mt={1.5}>
                <Box>From：TM name</Box>
                <Box mt={0.5}>Contributor：Translator's name</Box>
                <Box mt={0.5}>Last Modified：2021-06-17 10:23:20</Box>
              </Box>
            </>
          </TabPanel>
          <TabPanel value={value} index="mt">
            <>
              <TableContainer>
                <Table>
                  <TableBody>
                    <TableRow onClick={() => handleClick(6)}>
                      <TableCell style={{ width: "42%" }}>
                        凝心聚力，继往开来 携手共谱合作新篇章
                      </TableCell>
                      <TableCell align="center" style={{ minWidth: 60 }}>
                        MT
                      </TableCell>
                      <TableCell id="r6">
                        Keeping up the Momentum and Working Together for a New
                        Chapter in China- CEEC Cooperation
                      </TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
              <Box fontSize={12} mt={1.5}>
                <Box>From：TM name</Box>
                <Box mt={0.5}>Contributor：Translator's name</Box>
                <Box mt={0.5}>Last Modified：2021-06-17 10:23:20</Box>
              </Box>
            </>
          </TabPanel>
          <TabPanel value={value} index="query">
            <>
              <Box mb={1} display="flex" justifyContent="space-between">
                <Typography className={classes.boxTitle}>Query Log</Typography>
                <Tooltip title="https://www.marscat.ai/project/questions?id=20210712103">
                  <Typography className={`${classes.copyLink} clickable_icon`}>
                    Copy Link{" "}
                    <Icons.LinkOutlinedIcon style={{ marginLeft: 7 }} />
                  </Typography>
                </Tooltip>
              </Box>
              <Box>
                <TextField
                  className={classes.queryField}
                  label="Enter query log"
                  multiline
                  rows={6}
                  fullWidth
                  variant="outlined"
                />
                <Button
                  size="small"
                  variant="contained"
                  color="primary"
                  className={classes.addQueryBtn}
                  disableElevation
                >
                  Add
                </Button>
              </Box>
              <Box py={4}>
                <Divider />
              </Box>
              {[0, 1].map((val, index) => (
                <MessageBox />
              ))}
            </>
          </TabPanel>
        </Box>
      </Paper>
    </Box>
  );
};

export default React.memo(SegmentDataBox);
