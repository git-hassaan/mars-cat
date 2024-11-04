const logout = () => {
    const token = localStorage.getItem('access_token');
    localStorage.removeItem('access_token');
    // let logoutUrl: any = process.env?.REACT_APP_SSO_LOGOUT_URL;
    let logoutBaseUrl: any = process.env?.REACT_APP_SSO_ENDPOINT;
    window.location.href = logoutBaseUrl+'/logout?access_token='+token+'&redirect_url='+encodeURI(window.location.href);
};

export default logout;