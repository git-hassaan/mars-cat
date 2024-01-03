import React, { useEffect, useState } from "react";
import { gql, useMutation } from '@apollo/client';

const REGISTER_USER_GQL = gql`mutation registerUser($firstName: String!,$lastName: String!, $email: String, $accessToken: String){
    registerUser(firstName: $firstName,lastName: $lastName,email: $email, accessToken: $accessToken ) {
        id
    }

}`;


export const Authentication = (props: any) => {

    const [token, setToken] = useState('');

    const [registerUser, { loading: loadingSegments }] = useMutation(REGISTER_USER_GQL, {
        errorPolicy: 'all',
        onCompleted: (data: any) => {
            // console.log(data);
            // setData(data);
            localStorage.setItem('access_token', token);

            const url = localStorage.getItem('referer');
            if (url && typeof url != "undefined") {
                localStorage.removeItem('referer');
                window.location.href = url;
            } else {
                window.location.href = '/';
            }

        }, onError: (error: any) => {

            alert(error);
        }
    });

    const getUrlParameterValue = (name: any) => {
        // eslint-disable-next-line no-empty-character-class
        name = name.replace(/[]/, '\\[').replace(/[\]]/, '\\]');
        const regex = new RegExp('[\\?&]' + name + '=([^&#]*)');
        const results = regex.exec(window.location.search);
        return results === null ? '' : decodeURIComponent(results[1].replace(/\+/g, ' '));
    }

    useEffect(() => {
        const accessToken = getUrlParameterValue('accessToken');

        setToken(accessToken);
        if (!accessToken) {
            console.log("Token Debug1 -> No access token in URL.")
            const token = localStorage.getItem('access_token');

            if (!token) {
                // setIsRedirecting(true);
                localStorage.setItem('referer', window.location.href);
                window.location.href = (process.env.REACT_APP_SSO_ENDPOINT + '/login?redirect_url=' + window.location.href);
            } else {
                console.log("Token Debug2 -> Setting token in local storage: ", token)
                localStorage.setItem('access_token', token);
                // dispatch(setAuth(token));
            }
        } else if (accessToken) {
            const name = getUrlParameterValue('first_name');
            const email = getUrlParameterValue('email');
            const firstName = name;
            const lastName = getUrlParameterValue('last_name');
            console.log("Token Debug3 -> Access token from url: ", accessToken)
            console.log("Token Debug3 -> email: ", email)
            registerUser({
                variables: {
                    firstName: firstName,
                    lastName: lastName,
                    email: email,
                    accessToken: accessToken
                }
            });
        }
    }, []);

    return (<></>);
};