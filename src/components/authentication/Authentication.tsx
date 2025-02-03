import React, { useEffect, useState } from "react";
import { gql, useMutation } from '@apollo/client';
import useErrorHandler from "src/helpers/custom-hooks/UseErrorHandler";
import CustomSnackbar from "../custom-snackbar/CustomSnackbar";
import { getCookie } from "src/helpers/custom-hooks/GetCookie";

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

    const {
        gqlError,
        gqlErrorSnackBar,
        handleErrorSnackBarClose,
        handleError,
    } = useErrorHandler();

    const [registerUser, { loading: loadingSegments }] = useMutation(REGISTER_USER_GQL, {
        errorPolicy: 'all',
        onCompleted: (data: any) => {
            setCookie('access_token', token, 1);
            const url = localStorage.getItem('referer');
            if (url && typeof url != "undefined") {
                window.location.href = url;
            } else {
                window.location.href = '/';
            }
        }, onError: handleError

    });


    function removeQueryParams(url: any, paramsToRemove: any) {
        const urlObj = new URL(url);
        paramsToRemove?.forEach((param: any) => urlObj?.searchParams.delete(param));
        return urlObj?.toString();
    }

    const getUrlParameterValue = (name: any) => {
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
        // const lastName = getUrlParameterValue('last_name');
        const username = getUrlParameterValue('username');
        const _token = getCookie('access_token');

        if (cloudToken) {
            setToken(cloudToken);
        } else if (accessToken) {
            setToken(accessToken);
        } else if (_token) {
            setToken(_token);
        }

        if (username && !refreshToken && !accessToken && !cloudToken) {
            const url = localStorage.getItem('referer');
            if (url && typeof url != "undefined") {
                localStorage.removeItem('referer');
                window.location.href = url;
            }
        }
        // else if (refreshToken && lastName) {
        //     const url = localStorage.getItem('referer');
        //     if (url && typeof url != "undefined") {
        //         window.location.href = url;
        //     }
        // }
        else if (!accessToken && !cloudToken) {
            if (!_token) {
                window.location.href = (process.env.REACT_APP_SSO_ENDPOINT + '/login?redirect_url=' + window.location.origin);
            }
        } else if (!accessToken && cloudToken) {
            if (getCookie('access_token') != cloudToken /*|| localStorage.getItem('first_name') != cloudFirstname*/) {

                const url = window.location.href;
                const paramsToRemove = ['accessToken', 'token', 'email', 'first_name'];
                const cleanedUrl = removeQueryParams(url, paramsToRemove);

                // Store the cleaned URL in localStorage
                localStorage.setItem('referer', cleanedUrl);
                localStorage.setItem('first_name', cloudFirstname ? cloudFirstname : '');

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

            if (window.location.href.includes("/home")) {
                localStorage.setItem('referer', window.location.href);
            }

            registerUser({
                variables: {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    accessToken: finalToken
                }
            });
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