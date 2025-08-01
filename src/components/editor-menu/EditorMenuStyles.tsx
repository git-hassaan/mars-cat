import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        actionBtn: {
            backgroundColor: '#F2F2F2',
            padding: '12px 16px',
            borderRadius: '5px',
            width: '75px',
        },
        rowButton: {
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'start',
            width: '100%',
            gap: '4px',
            '&:hover #actionBtnLabel': {
                color: '#000',
            },
        },
        actionWrap: {
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            minWidth: 'auto',
            height: '90px',
            '& .main-button': {
                // border: '1px solid red',
                padding: '0 !important',
                '& .MuiButton-root': {
                    border: 'none',
                    minWidth: 'auto',
                    '& .MuiButton-label': {
                        '& p': {
                            fontSize: 14,
                            // marginTop: 5,
                            lineHeight: '10px',
                        },
                        '& svg': {
                            fontSize: 10,
                        }
                    }
                }
            },
            [theme.breakpoints.down(1430)]: {
                backgroundColor: '#32ffaaaa',
                minWidth: 60,
                height: 65,
                // marginRight: 10,
                '& .MuiButtonGroup-root': {
                    height: '65px !important',
                },
                '& .MuiCardContent-root': {
                    '& .MuiButton-root': {
                        '& .MuiButton-label': {
                            '& p': {
                                fontSize: '10px !important',
                                minWidth: '30px !important',
                                maxWidth: '55px !important',
                                marginTop: '3px !important',
                                lineHeight: '12px !important'
                            },
                            '& svg': {
                                fontSize: '16px !important',
                                width: '16px !important',
                                height: '16px !important',
                            }
                        }
                    }
                },
            }
        },
        buttonLabel: {
            display: 'flex',
            fontSize: '14px',
            color: '#757575',
            padding: '8px 0'
        },
        doubleBtnLabel: {
            display: 'flex',
            fontSize: '14px',
            color: '#757575',
            marginLeft: "4px"
        },
        buttonWithTwoOptions: {
            display: 'flex',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '8px',
            '& svg': {
                fontSize: 20,
            },
        },
        actionIcon: {
            fontSize: '14px !important',
            color: '#323232',
            marginTop: -1,
        },
        disabledActionIcon: {
            color: "#00000042",
        },
        headerMenu: {
            '& .MuiPaper-root': {
                filter: 'drop-shadow(0px 2px 6px rgba(0, 0, 0, 0.2))',
                boxShadow: 'none'
            },
            '& .MuiListItem-root': {
                fontSize: '13px !important',
                padding: '10px 16px',
                '& svg': {
                    fontSize: 15,
                    marginRight: 4
                }
            },
        },
        buttonGroup: {
            display: 'flex !important',
            flexWrap: 'wrap',
            alignContent: 'center',
            justifyContent: 'center',
            '&>button': {
                flex: '0 0 33.33%',
                padding: 1,
                minWidth: 'auto',
                height: 35,
            },
            '& .MuiButtonGroup-groupedHorizontal': {
                border: 'none !important'
            }
        },
        pairButtons: {
            display: 'flex',
            flexDirection: 'column',
            // gap: 6,
            width: '100%',
            '& > button': {
                justifyContent: 'space-between',
                padding: '6px 12px',
                textAlign: 'left'
            },
            '& .MuiButton-outlined': {
                border: 'none !important'
            },
        },
        btnGroup: {
            '& .MuiButton-outlined': {
                padding: '0 !important',

                border: 'none !important'
            },
        },
        singleBtn: {
            fontSize: '14px',
            width: '100%',
            border: 'none',
            boxShadow: 'none',
            '&:hover': {
                boxShadow: 'none',
                border: 'none',
            },
            '&:hover #actionBtnLabel, &:hover #actionBtnLabel1,': {
                color: '#000',
            },
            '&:hover #arrowDownIcon': {
                '& svg path': {
                    stroke: '#000',
                },
            },
        },
        singleActionBtn: {
            fontSize: '14px',
            width: '100%',
            border: 'none',
            boxShadow: 'none',
            '&:hover': {
                backgroundColor: 'transparent',
                boxShadow: 'none',
                border: 'none',
            },
            '&:hover #actionBtnLabel1,': {
                color: '#000',
            },
        },
        firstBtn: {
            padding: '10px 0px 10px 10px'
        },
        secondBtn: {
            padding: '10px 10px 10px 0px'
        },

        activeBtn: {
            color: '#f77d3d',
            '& svg:not(.ignore-fill) path': {
                fill: '#f77d3d',
            },
        },

        iconBtn: {
            fontSize: '12px',
        },
        parentModalStyles: {
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '70%',
            backgroundColor: '#ffffff',
            border: '1px solid #dedede',
            borderRadius: '4px',
            boxShadow: '24',
        },
        submitModalStyles: {
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '30%',
            backgroundColor: '#ffffff',
            border: '1px solid #dedede',
            borderRadius: '4px',
            boxShadow: '24',
        },
        submitModalMsg: {
            padding: '20px',
        },
        cancelButton: {
            backgroundColor: '#c5c5c5',
            marginRight: '8px',
            '& .MuiButton-label': {
                color: '#ffffff'
            }
        },
        modalTitle: {
            padding: '16px 20px 16px 20px',
            fontSize: '20px',
            fontWeight: 'bold'
        },
        modalBody: {
            padding: '20px',
        },
        modalFooter: {
            padding: '16px 20px 16px 20px',
            borderTop: '1px solid #dedede',
            display: 'flex',
            justifyContent: 'right'
        },
        labelStyle: {
            '& .MuiFormControlLabel-label': {
                fontSize: '13px',
            }
        },
        checkboxColor: {
            color: '#f77d3d',
            padding: '8px !important',
            '&.Mui-checked svg': {
                color: '#f77d3d !important',
                width: '18px !important',
                height: '18px !important',
            },
            '&.MuiIconButton-colorSecondary svg': {
                width: '18px !important',
                height: '18px !important',

            },
            '&.MuiCheckbox-indeterminate svg': {
                color: '#f77d3d !important',
            }
        },
        disableBtn: {
            opacity: 0.5
        },
        enableBtn: {
            opacity: '1 !important',
        },
        sticky: {
            display: 'flex',
            alignItems: 'center',
            backgroundColor: '#fff',
            border: '1px solid #9D9D9D',
            borderLeft: 'none',
            borderRight: 'none',
            marginBottom: '8px',
            width: '100%',
            height: 'auto',
            zIndex: 999,
            padding: '0px 10px 0px 10px',
            [theme.breakpoints.down(1430)]: {
                maxHeight: '86px !important',
            }
        },
        stickyShadow: {
            boxShadow: '0 2px 3px -2px grey'
        },
        closeButton: {
            position: 'absolute',
            right: theme.spacing(1),
            top: theme.spacing(1),
            padding: 7,
            '& svg': {
                color: '#0000004D'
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
            }
        },
        splitModal: {
            position: 'absolute' as 'absolute',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            width: '50%',
            backgroundColor: '#ffffff',
            border: '1px solid #dedede',
            borderRadius: '4px',
            boxShadow: '24',
        },

        splitModalTitle: {
            padding: '16px 20px 16px 20px',
            borderBottom: '1px solid #dedede',
            fontSize: '20px',
            fontWeight: 'bold'
        },
        splitModalBody: {
            padding: '20px',
        },
        splitModalFooter: {
            padding: '16px 20px 16px 20px',
            borderTop: '1px solid #dedede',
            display: 'flex',
            justifyContent: 'right'
        },
        textArea: {
            width: '100%',
            borderRadius: '4px',
            borderColor: '#dedede',
        },
        footerWrap: {
            '&.MuiSvgIcon-root': {
                color: 'red !important',
                fill: 'red !important'
            },
        },
        splitText: {
            width: '100%',
            '& fieldset': {
                border: '1px solid #E5E5E5',
                filter: 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.07))'
            },
            '& .MuiInputBase-root': {
                padding: '13px 16px',

            },
            '& .MuiInputLabel-outlined': {
                transform: 'translate(16px, 13px) scale(1)',
                fontSize: 12,
            },
            '& .MuiInputLabel-outlined.MuiInputLabel-shrink': {
                transform: 'translate(14px, -4px) scale(0.9) !important'
            },
            '& textarea': {
                fontSize: 13,
                padding: '13px 16px',
            },
            '& .MuiOutlinedInput-root.Mui-focused': {
                '& fieldset': {
                    border: '1px solid #f77d3d !important',
                    outline: 'none !important'
                }
            },
            '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                    borderColor: '#E5E5E5',
                },
            },
            '& .MuiInputBase-root.MuiOutlinedInput-root.MuiInputBase-formControl.MuiInputBase-multiline.MuiOutlinedInput-multiline': {
                padding: 0,
            }
        },
        splitHeading: {
            fontSize: '14px',
            fontWeight: 400,
            color: '#494949',
            marginBottom: '2px'

        },
        snackbarContainer: {
            position: 'fixed',
        },
        paper: {
            minWidth: "500px",
            padding: "20px"
        },
        dialogBoxWrap: {
            boxShadow: 'none'
        },
        dialogTitle: {
            padding: '0',
            '& h2': {
                fontSize: '20px',
                fontWeight: 'bold',
                marginBottom: '15px'
            }
        },
        dialogContent: {
            padding: '0',
            paddingBottom: '20px'
        },
        dialogActions: {
            padding: '0'
        },
        textField: {
            '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
                WebkitAppearance: 'none',
                margin: 0,
            },
        },
        valueBox: {
            color: 'red'
        }
    }),
);

export default useStyles;