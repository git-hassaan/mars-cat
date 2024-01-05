const logout = () => {
    const token = localStorage.getItem('access_token');
    localStorage.removeItem('access_token');
    let logoutUrl: any = process.env?.REACT_APP_SSO_LOGOUT_URL;
    window.location.href = logoutUrl + token;
};

export default logout;