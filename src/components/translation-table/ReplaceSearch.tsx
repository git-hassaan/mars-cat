import React, { useEffect, useState } from "react";
import {
    Box,
    Button,
    TextField,
    FormControlLabel,
    IconButton,
    Checkbox,
    Tooltip,
} from "@material-ui/core";
import * as Icons from "src/material-ui";
import { withStyles, Theme } from "@material-ui/core/styles";
import { useTranslation } from "react-i18next";

const ReplaceBody = (
    classes: any,
    value: any,
    searchSourceText: any,
    searchTargetText: any,
    targetValue: any,
    replaceText: any,
    disableReplace: any,
    handleReplaceWith: any,
    handleCaseCheck: any,
    disableReplaceAll: any,
    handleReplaceAll: any,
    handleClearFilters: any,
    translationDataCount: any,
    markOption: any,
) => {

    const [caseSensitive, setCaseSensitive]: any = useState(false);

    useEffect(() => {
        setCaseSensitive(markOption.caseSensitive)
    }, [markOption.caseSensitive])

    const LightTooltip = withStyles((theme: Theme) => ({
        tooltip: {
            backgroundColor: theme.palette.common.white,
            color: '#494949',
            border: '1px solid #E0E0E0',
            fontSize: 12,
            margin: '2px 0'
        },
        arrow: {
            "&::before": {
                backgroundColor: theme.palette.common.white,
                border: '1px solid #E0E0E0',
            }
        },
    }))(Tooltip);
    const { t } = useTranslation();

    return (
        <Box p={3} display="flex" justifyContent="flex-start">
            <Box className={classes.searchIcon} mr={2.75}>
                <Icons.ListSearchIcon className="custom_icon" />
            </Box>
            <Box className={classes.fieldWrap} position="relative">
                <TextField
                    id='searchSourceText'
                    variant="outlined"
                    size="small"
                    placeholder={t("common.original") as any}
                    onChange={searchSourceText}
                    value={value}
                />
                <TextField
                    id='searchTargetText'
                    variant="outlined"
                    size="small"
                    onChange={searchTargetText}
                    placeholder={t("common.translation") as any}
                    value={targetValue}

                />
                <TextField
                    variant="outlined"
                    size="small"
                    placeholder={t("common.replaceWith") as any}
                    className={classes.replaceWithField}
                    onChange={replaceText}
                />
                <Box position="absolute" bottom={0} right={-220}>
                    <Button
                        size="small"
                        variant="contained"
                        color="primary"
                        className={classes.replaceBtn}
                        disabled={disableReplace}
                        onClick={handleReplaceWith}
                    >
                        {t("common.replace") as any}
                    </Button>

                    <Button
                        size="small"
                        variant="contained"
                        color="primary"
                        className={classes.replaceBtn}
                        disabled={disableReplaceAll}
                        onClick={handleReplaceAll}
                    >
                        Replace All
                    </Button>
                </Box>
            </Box>
            <Box height={48} ml={3} mt={-1} display="flex">
                <LightTooltip title="Case-sensitive" placement="bottom">
                    <FormControlLabel
                        control={
                            <Checkbox
                                checked={caseSensitive}
                                onChange={() => { handleCaseCheck(!caseSensitive); setCaseSensitive(!caseSensitive) }}
                                name="caseSensitive"
                                size="small"
                            />
                        }
                        label="Aa"
                    />
                </LightTooltip>
                {value ? (
                    <LightTooltip title="Refresh segments" placement="bottom">
                        <IconButton onClick={searchSourceText}>
                            <Icons.CachedRoundedIcon />
                        </IconButton>
                    </LightTooltip>
                ) : targetValue ? (
                    <LightTooltip title="Refresh segments" placement="bottom">
                        <IconButton onClick={searchTargetText}>
                            <Icons.CachedRoundedIcon />
                        </IconButton>
                    </LightTooltip>
                ) : (
                    <LightTooltip title="Refresh segments" placement="bottom-start">
                        <IconButton disabled>
                            <Icons.CachedRoundedIcon />
                        </IconButton>
                    </LightTooltip>
                )}
                <LightTooltip title="Remove all filters" placement="bottom">
                    <IconButton onClick={handleClearFilters} style={{ width: 48 }}>
                        <Icons.CleanIcon className="custom_icon" />
                    </IconButton>
                </LightTooltip>
                {translationDataCount ? (
                    <Box p={2} color={"#7f7f7f"}>
                        Found:
                        <span
                            style={{
                                marginLeft: "4px",
                                color: "#7f7f7f",
                                fontWeight: "bold",
                            }}
                        >
                            {translationDataCount}
                        </span>
                    </Box>
                ) : (
                    ""
                )}
            </Box>
        </Box >
    );
};

export default ReplaceBody;


