import React, { useEffect, useState } from "react";
import { gql, useMutation } from '@apollo/client';
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import CustomSnackbar from "../custom-snackbar/CustomSnackbar";
import { getCookie } from "src/helpers/custom-hooks/GetCookie";
import { useNavigate } from "react-router-dom";

const REGISTER_USER_GQL = gql`mutation registerUser($firstName: String!,$lastName: String!, $email: String, $accessToken: String){
    registerUser(firstName: $firstName,lastName: $lastName,email: $email, accessToken: $accessToken ) {
        id
    }

}`;

const setCookie = (name: string, value: string, days: number): void => {
    const date = new Date();
    date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
    document.cookie = `${name}=${value};expires=${date.toUTCString()};path=/`;
};

export const Authentication = (props: any) => {

    const [token, setToken] = useState('');
    const navigate = useNavigate();

    const {
        gqlError,
        gqlErrorSnackBar,
        handleErrorSnackBarClose,
        handleError,
    } = useErrorHandler();

    const [registerUser, { loading: loadingSegments }] = useMutation(REGISTER_USER_GQL, {
        errorPolicy: 'all',
        onCompleted: (data: any) => {
            // setData(data);
            // localStorage.setItem('access_token', token);
            setCookie('access_token', token, 1);

            // const cloudToken = getQueryParam('token');

            // if (!cloudToken) {
            const url = localStorage.getItem('referer');
            if (url && typeof url != "undefined") {
                localStorage.removeItem('referer');
                // window.location.href = url;
                navigate(url);

            } else {
                window.location.href = '/';
            }
            // }
        }, onError: handleError

    });

    const getUrlParameterValue = (name: any) => {
        // eslint-disable-next-line no-empty-character-class
        name = name.replace(/[]/, '\\[').replace(/[\]]/, '\\]');
        const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
        const results = regex.exec(window.location.search);
        return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
    };

    const getQueryParam = (parameterName: any) => {
        const urlSearchParams = new URLSearchParams(window.location.search);
        return urlSearchParams.get(parameterName);
    };

    useEffect(() => {

        const accessToken = getUrlParameterValue('accessToken');
        const refreshToken = getUrlParameterValue('RefreshToken');
        const cloudToken = getQueryParam('token');
        const cloudFirstname: any = getQueryParam('first_name');
        const email = getQueryParam('email');
        const lastName = getUrlParameterValue('last_name');
        const username = getUrlParameterValue('username');

        if (cloudToken) {
            setToken(cloudToken);
        } else {
            setToken(accessToken);
        }

        if (username && !refreshToken && !accessToken && !cloudToken) {
            const url = localStorage.getItem('referer');

            if (url && typeof url != "undefined") {
                localStorage.removeItem('referer');
                // window.location.href = url;
                navigate(url);
            }
            // Save the token to localStorage
            // localStorage.setItem('access_token', finalToken);
        } else if (refreshToken && lastName) {
            const url = localStorage.getItem('referer');

            if (url && typeof url != "undefined") {
                localStorage.removeItem('referer');
                // window.location.href = url;
                navigate(url);
            }
            // Save the token to localStorage
            // localStorage.setItem('access_token', finalToken);
        } else if (!accessToken && !cloudToken) {
            // const token = localStorage.getItem('access_token');
            const token = getCookie('access_token');


            if (!token) {
                // setIsRedirecting(true);
                localStorage.setItem('referer', window.location.href);
                window.location.href = (process.env.REACT_APP_SSO_ENDPOINT + '/login?redirect_url=' + window.location.origin);
            } else {
                // localStorage.setItem('access_token', token);
                setCookie('access_token', token, 1);

                // dispatch(setAuth(token));
            }
        } else if (!accessToken && cloudToken) {
            // if (localStorage.getItem('access_token') != cloudToken /*|| localStorage.getItem('first_name') != cloudFirstname*/) {
            if (getCookie('access_token') != cloudToken /*|| localStorage.getItem('first_name') != cloudFirstname*/) {
                // localStorage.setItem('access_token', cloudToken);
                setCookie('access_token', cloudToken, 1);
                localStorage.setItem('first_name', cloudFirstname ? cloudFirstname : '');
                localStorage.setItem('referer', window.location.href);

                registerUser({
                    variables: {
                        firstName: cloudFirstname || '',
                        lastName: '',
                        email: email,
                        accessToken: cloudToken
                    }
                });
            }
        } else if (accessToken || cloudToken) {
            const name = getUrlParameterValue('first_name');
            const email = getUrlParameterValue('email');
            const firstName = name;
            const lastName = getUrlParameterValue('last_name');

            const finalToken = cloudToken || accessToken; // Use cloudToken if it exists, otherwise use accessToken

            // localStorage.setItem('referer', window.location.href);
            registerUser({
                variables: {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    accessToken: finalToken
                }
            });

            // Save the token to localStorage
            // localStorage.setItem('access_token', finalToken);
            setCookie('access_token', finalToken, 1);
        }

        // Remove token and email from URL params
        const urlSearchParams = new URLSearchParams(window.location.search);
        urlSearchParams.delete('accessToken');
        urlSearchParams.delete('token');
        urlSearchParams.delete('email');
        urlSearchParams.delete('first_name');
        const newUrl = `${window.location.pathname}?${urlSearchParams.toString()}`;
        window.history.pushState({}, document.title, newUrl);
    }, []);

    return (<><CustomSnackbar
        error={gqlError}
        open={gqlErrorSnackBar}
        onClose={handleErrorSnackBarClose}
    /></>);
};