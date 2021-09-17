import { createTheme, responsiveFontSizes  } from '@material-ui/core/styles';

let ThemeConfig = createTheme({
  
  palette: {
    type: "light",
    primary: {
      light: '#f3996b',
      main: '#F77D3D',
      dark: '#e86a28',
      contrastText: '#fff'
    },
    secondary: {
      light: '#f9d696',
      main: '#F8C567',
      dark: '#e8b453',
      contrastText: '#fff'
    },
    error: {
      light: '#e57373',
      main: '#f44336',
      dark: '#d32f2f'
    },
    warning: {
      light: '#ffb74d',
      main: '#ff9800',
      dark: '#ff9800'
    },
    info: {
      light: '#64b5f6',
      main: '#2196f3',
      dark: '#1976d2'
    },
    success: {
      light: '#81c784',
      main: '#4caf50',
      dark: '#388e3c'
    },
    grey:{
      100:'#fff'
    },
    text: {
      primary: '#494949',
      secondary: '#6b778c',
      disabled: 'rgba(0,0,0,0.38)',
      hint: 'rgba(0,0,0,0.38)'
    },
  },
  
  typography: {
    fontSize: 14,
    h1: {
      // '@media (min-width:600px)': {
      //   fontSize: '1.5rem'
      // },
    },
    button: {
      // fontSize: '1rem',
      fontSize: '0.875rem',
      textTransform: 'none',
      // minHeight: 40,
      // ripple: {
      //   color: 'red',
      // },
    },
    fontFamily: [
      '"Segoe UI Regular"',
      '"Segoe UI Light"',
      '"Segoe UI Semibold"',
      '"Al Bayan Plain"',
      '"Arial"',
      '"Segoe UI Bold"',
      '"Segoe UI Symbol"',
      '"Segoe UI Emoji"',
      '"-apple-system"',
      '"BlinkMacSystemFont"',
      '"Segoe UI"',
      '"Roboto"',
      '"Helvetica Neue"',
      '"Arial"',
      '"sans-serif"',
      '"Apple Color Emoji"',
      'sans-serif'
      
    ].join(','),
  },
  
  overrides: {
    // MuiCssBaseline: {
    //   '@global': {
    //     'body': {
    //     }
    //   },
    // },
    
    // MuiButton: {
    //   text: {
    //     color: 'white',
    //     root: {
    //       fontSize: '1rem',
    //     }
    //   },
      
    // },

    MuiAppBar:{
      colorDefault: {
        color: '#494949'
      },
      root:{
        boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.15) !important'
      },
    },

    MuiLinearProgress:{
      determinate:{
        backgroundColor: '#f3f3f3'
      }
    },

    MuiListItem:{
      button:{
        '&:hover':{
          backgroundColor: '#F77D3D',
          color: '#fff'
        }
      }
    },

    MuiCard:{
      root:{
        filter: 'drop-shadow(0px 1px 2px rgba(0, 0, 0, 0.07))',
        boxShadow: 'none'
      }
    },
    
    // MuiButton: {
    //   sizeLarge: {
    //     // Adjust spacing to reach minimal touch target hitbox
    //     minHeight:56,
    //   },
    // },

    MuiSvgIcon:{
      root:{
        color: '#00000080'
      }
    },

    MuiFormLabel: {
      asterisk: {
        color: '#ff0000',
      },
    },

    //overriding typography
    MuiTypography:{
      h1:{
        // fontSize: 1,
        // '@media (min-width:800px)': {
        //   fontSize: '1rem'
        // },
        // '@media (min-width:600px)': {
        //   fontSize: '1.5rem',
        // }
      }
    }

  }
  
});

ThemeConfig = responsiveFontSizes(ThemeConfig);

export default ThemeConfig;