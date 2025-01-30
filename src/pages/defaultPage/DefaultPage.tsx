import React, { useState, useEffect } from 'react';
import { Box, Typography, TextField, Checkbox, InputLabel, Button } from '@material-ui/core';
import useStyles from "../../pages/projects/ProjectStyles";
import { useNavigate } from 'react-router-dom';

const DefaultPage = () => {
    const classes = useStyles();
    const navigate = useNavigate();

    // useEffect(() => {
    //     if (localStorage.getItem('redirectUrl')) {
    //         const url: any = localStorage.getItem('redirectUrl');
    //         localStorage.removeItem('redirectUrl');

    //         const relativeUrl = url.replace(window.location.origin, "");

    //         navigate(relativeUrl);

    //         // navigate(url);
    //         // window.location.href = url;
    //     }
    // }, []);

    useEffect(() => {
        const lastVisitedUrl = localStorage.getItem("lastVisitedUrl");

        if (lastVisitedUrl) {
            localStorage.removeItem("lastVisitedUrl"); // Clear after redirect
            window.location.href = lastVisitedUrl; // Redirect to last visited page
        }
    }, []);

    return (
        <Box className={classes.defaultPage} px={8} py={8}>
            <Box display={'flex'} justifyContent={'center'}>
                <img style={{ width: '300px', height: '300px' }} src="/assets/images/Marscat.svg" alt="MarsCat" />
            </Box>
        </Box>
    );
}

export default DefaultPage;