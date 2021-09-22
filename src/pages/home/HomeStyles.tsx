import { createStyles, makeStyles, Theme } from '@material-ui/core/styles';

export const useStyles = makeStyles((theme: Theme) =>
    createStyles({
        boxWrap: {
            borderRadius:8,
            boxShadow: '0px 0px 0px 0px rgb(0 0 0 / 20%), 0px 0px 0px 0px rgb(0 0 0 / 20%), 0px 0px 7px 0px rgb(0 0 0 / 6%) !important',
            height:"100%"
        },
        translationTable:{
            '& tr td':{
                '&:nth-child(1)':{
                    minWidth:30
                },
                '&:nth-child(2)':{
                    width:'40%',
                    position:'relative'
                },
                '&:nth-child(3)':{
                    minWidth:53
                },
                '&:nth-child(4)':{
                    width:'47%'
                },
                '&:nth-child(5)':{
                    minWidth:50
                },
            },
            '& .MuiSvgIcon-root':{
                fontSize: 20
            },
            '& del':{
                color: '#f24822'
            },
            ' & ins':{
                color: '#43a047'
            }
        },
        fieldWrap:{
            width: '72%',
            display: 'flex',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            '& .MuiFormControl-root':{
                width:'calc(50% - 12px)',
                '& .MuiOutlinedInput-inputMarginDense':{
                    paddingTop: 5.5,
                    paddingBottom: 9.5,
                    backgroundColor: 'rgba(232,232,232,0.5)',
                    borderRadius: 2,
                    '&::placeholder':{
                        color: '#0000008A',
                        fontSize: 13,
                        opacity:1
                    }
                },
                '& fieldset':{
                    border: 'none'
                }
            }
        },
        replaceBtn:{
            height: 34,
            minWidth: 90,
            marginLeft: 16
        },
        textStatus:{
            fontSize: '12px !important',
            width: 'auto !important',
            height: 'auto !important',
            display: 'inline-block !important',
            padding: '3px 5px',
            borderRadius: '2px !important',
            '&.transparent':{
                backgroundColor:'transparent !important',
                color: '#C4C4C4',
                border:'1px solid #C4C4C4'
            },
        },
        segmentTabBar:{
            boxShadow: 'none !important',
            borderBottom: '2px solid #E5E5E5',
            '& .MuiTab-root':{
                minWidth: 80
            }
        },
        searchIcon:{
            '& svg':{
                width: 21,
                height: 'auto'
            }
        },
        infoIconBlue:{
            color:"#3D5882"
        },
        replaceWithField:{
            width: '100% !important',
            marginTop:'16px !important'
        },
        sourceIcon:{
            position: 'absolute',
            right: 9
        },
        tbFields:{
            '& .MuiFormControl-root':{
                width:'calc(50% - 4px)',
                '& .MuiOutlinedInput-inputMarginDense':{
                    paddingTop: 5.5,
                    paddingBottom: 9.5,
                    backgroundColor: 'rgba(232,232,232,0.5)',
                    borderRadius: 2,
                    '&::placeholder':{
                        color: '#0000008A',
                        fontSize: 13,
                        opacity:1
                    }
                },
                '& fieldset':{
                    border: 'none'
                }
            }
        },
    }),
);

export default useStyles;