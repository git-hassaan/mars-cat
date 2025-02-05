import { getCookie } from "./GetCookie";
import { removeCookie } from "./RemoveCookie";

const logout = () => {
    // Temporarily save cookie token and then remove from Cookies
    const token = getCookie('access_token');
    removeCookie('access_token');

    // save referer in localstorage
    localStorage.setItem('referer', window.location.href);

    // Redirect user to cognito login page
    let logoutBaseUrl: any = process.env?.REACT_APP_SSO_ENDPOINT;
    const logoutUrl = `${logoutBaseUrl}/logout?access_token=${token}&redirect_url=${window.location.origin}`;
    window.location.href = logoutUrl;
};

export default logout;