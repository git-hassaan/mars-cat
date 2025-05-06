import { Slider } from '@material-ui/core';
import { createStyles, makeStyles, withStyles, Theme } from '@material-ui/core/styles';
import Tooltip from "@material-ui/core/Tooltip";


export const PrettoSlider = withStyles({
    thumb: {
        height: 24,
        width: 24,
        backgroundColor: '#fff',
        border: '2px solid currentColor',
        marginTop: -8,
        marginLeft: -12,
        '&:focus, &:hover, &$active': {
            boxShadow: 'inherit',
        },
    },
    active: {},
    valueLabel: {
        left: 'calc(-50% + 4px)',
    },
    track: {
        height: 6,
        borderRadius: 4,
    },
    rail: {
        height: 6,
        borderRadius: 4,
    },
})(Slider);

export const LightTooltip = withStyles((theme: Theme) => ({
    tooltip: {
        backgroundColor: theme.palette.common.white,
        color: "#494949",
        border: "1px solid #E0E0E0",
        fontSize: 12,
        margin: "2px 0",
    },
}))(Tooltip);

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        header: {
            '& .MuiToolbar-root': {
                justifyContent: 'space-between'
            }
        },
        headerItem: {
            marginLeft: '16px',
            [theme.breakpoints.down(1430)]: {
                marginLeft: '4px !important',
            }
        },
        headerSvg: {
            [theme.breakpoints.down(1430)]: {
                width: '0.8em',
                height: '0.8em'
            }
        },
        headerFont: {
            [theme.breakpoints.down(1430)]: {
                fontSize: '12px !important'
            }
        },
        fileNameStyles: {
            marginLeft: '32px',
            [theme.breakpoints.down(1430)]: {
                marginLeft: '0 !important',
            }
        },
        errorPrompt: {
            marginLeft: '12px',
            fontSize: '12px',
            color: '#3d80c3',
            fontWeight: 600,
            [theme.breakpoints.down(1430)]: {
                marginLeft: '0 !important',
            }
        },
        fontFeild: {
            width: '60px',
            minWidth: '60px',
            '& .MuiOutlinedInput-input': {
                padding: '6px 6px 6px 10px !important'
            }
        },
        homeHeader: {
            '& .MuiToolbar-root': {
                justifyContent: 'flex-end',
                backgroundColor: '#ffffff !important'
            }
        },
        progressBarStyles: {
            marginLeft: '40px',
            width: '250px',
            [theme.breakpoints.down(1430)]: {
                marginLeft: '20px !important',
                width: '200px !important',
            }
        },
        paper: {
            zIndex: 1,
        },
        item: {
            fontSize: '14px',
        },
        progressStatus: {
            display: 'flex',
            justifyContent: 'space-between',
        },
        root: {
            backgroundColor: '#fbcc6b',
        },
        translatedProgress: {
            "& .MuiLinearProgress-barColorPrimary": {
                backgroundColor: "#fbcc6b",
            },
        },
        reviewProgress: {
            "& .MuiLinearProgress-barColorPrimary": {
                backgroundColor: "#76d700",
            },
        },
        approvedProgess: {
            "& .MuiLinearProgress-barColorPrimary": {
                backgroundColor: "#f6c",
            },
        },
        logoDivider: {
            borderLeft: '1px solid #E5E5E5',
            paddingLeft: '28px',
            marginLeft: '14px',
            "& img": {
                maxWidth: '152px'
            },
            [theme.breakpoints.down(1430)]: {
                paddingLeft: '8px !important',
                marginLeft: '0px !important',
                "& img": {
                    maxWidth: '130px !important'
                },
            }
        },
        headerMenu: {
            marginTop: 36,
            marginLeft: 40,
            '& .MuiListItem-root': {
                fontSize: '13px !important',
                padding: '10px 16px',
                '& svg': {
                    fontSize: 15,
                    marginRight: 4
                }
            },
            '& .MuiListItem-root:hover': {
                '& svg': {
                    color: '#ffffff'
                }
            }
        },
        progressTextStyle: {
            fontSize: 13,
            marginBottom: 2,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            [theme.breakpoints.down(1430)]: {
                fontSize: '12px !important',
                marginBottom: '0 !important',
            }
        },
        modalContentTitle: {
            fontSize: 14,
            fontFamily: 'Roboto Medium'
        },
        typeRadioWrap: {
            '& .MuiFormGroup-root': {
                flexDirection: 'row',
                '& .MuiSvgIcon-root': {
                    fontSize: 18
                },
                '& .MuiTypography-root': {
                    fontSize: 13
                },
                '& .Mui-checked': {
                    '& .MuiSvgIcon-root': {
                        color: theme.palette.primary.main
                    },
                }
            },
            '& .MuiFormControl-root': {
                '&:nth-child(2)': {
                    width: 440,
                    marginLeft: 16
                },
                '& .MuiOutlinedInput-inputMarginDense': {
                    paddingTop: 5.5,
                    paddingBottom: 9.5,
                    backgroundColor: 'rgba(232,232,232,0.5)',
                    borderRadius: 2,
                    '&::placeholder': {
                        color: '#0000008A',
                        fontSize: 13,
                        opacity: 1
                    }
                },
                '& fieldset': {
                    border: 'none'
                }
            }
        },
        shortcutTable: {
            '& thead tr th': {
                '&:nth-child(1)': {
                    width: '50%'
                },
                '&:nth-child(2)': {
                    width: '50%'
                },
            },
            '& .MuiSvgIcon-root': {
                fontSize: 20
            },
            '& del': {
                color: '#f24822',
                textDecoration: 'line-through'
            },
            ' & ins': {
                color: '#43a047'
            },
        },
        textStyle: {
            textTransform: 'initial',
        },
        logoStyle: {
            cursor: 'pointer'
        },
        refreshIcon: {
            width: '16px',
            height: '16px',
            display: 'flex',
            [theme.breakpoints.down(1430)]: {
                width: '14px !important',
                height: '14px !important',
            }
        },
        refreshBtn: {
            width: '17px !important',
            height: '17px !important',
            '&:hover': {
                width: '17px !important',
                height: '17px !important',
            }
        },
        fileNameBtn: {
            '& .MuiButton-label': {
                maxWidth: '150px',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                display: 'block',
                [theme.breakpoints.down(1430)]: {
                    fontSize: '12px !important'
                }
            }
        },
        snackBarStyles: {
            '& .MuiAlert-standardError': {
                backgroundColor: "#f44336",
                color: '#ffffff',
            }
        },
        alertIcon: {
            '& .MuiSvgIcon-root': {
                color: '#ffffff !important'
            },
            '& .MuiAlert-message': {
                color: '#ffffff !important'
            }
        },
        logoutIcon: {
            color: "#f24822",
            marginRight: "8px !important"
        },
        loadingStyle: {
            fontSize: 10,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            color: '#3d80c3',
            marginRight: '8px'
        },
        loadingProgressStatus: {
            display: 'flex',
            justifyContent: 'flex-end',
            marginTop: '2px'
        },
        loadingSegStyle: {
            fontSize: 10,
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
        },
        errorMsg: {
            fontSize: '13px',
            color: 'red',
            marginTop: '8px'
        },
        hideTrack: {
            fontSize: '13px',
            marginTop: '24px'
        },
        trackSwitch: {
            fontSize: '14px'
        }
    }),
);

export default useStyles;