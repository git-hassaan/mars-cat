import { getCookie } from "./GetCookie";
import { removeCookie } from "./RemoveCookie";

const logout = () => {
    // const token = localStorage.getItem('access_token');
    const token = getCookie('access_token');
    // localStorage.removeItem('access_token');
    removeCookie('access_token');
    // let logoutUrl: any = process.env?.REACT_APP_SSO_LOGOUT_URL;
    let logoutBaseUrl: any = process.env?.REACT_APP_SSO_ENDPOINT;
    // alert(logoutBaseUrl+'/logout?access_token='+token+'&redirect_url='+encodeURI(window.location.href));



    const currentUrl = window.location.href;
    localStorage.setItem("lastVisitedUrl", currentUrl);
    window.location.href = `${logoutBaseUrl}/login?access_token=${token}&redirect_url=${window.location.origin}}`;

    const logoutUrl = `${logoutBaseUrl}/logout?access_token=${token}&redirect_url=${window.location.origin}`;

    // alert(logoutUrl);
    // console.log('logoutUrl',logoutUrl);

    localStorage.setItem('redirectUrl', window.location.href);

    window.location.href = logoutUrl;
};

export default logout;