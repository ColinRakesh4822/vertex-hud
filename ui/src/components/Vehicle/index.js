import React, { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import { Fade, useTheme } from '@mui/material';
import { makeStyles } from '@mui/styles';
import ReactHtmlParser from 'react-html-parser';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';

const useStyles = makeStyles((theme) => ({
    wrapper: {
        position: 'absolute',
        right: 20,
        bottom: 20,
        width: 'fit-content',
        filter: `drop-shadow(0 0 2px ${theme.palette.secondary.dark}e0)`,
        fontSize: 30,
        color: theme.palette.text.main,
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
    },
    speedometer: {
        position: 'relative',
        width: 120,
        height: 120,
    },
    speedometerCircle: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        borderRadius: '50%',
        border: '3px solid white',
        boxShadow: '0 0 5px rgba(0, 0, 0, 0.5)',
    },
    speedometerNumbers: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
    },
    speedometerNumber: {
        position: 'absolute',
        color: 'white',
        fontSize: 12,
        fontFamily: 'Arial, sans-serif',
        fontWeight: 'bold',
        textShadow: '0 0 3px rgba(0, 0, 0, 0.8)',
    },
    speedometerArc: {
        position: 'absolute',
        width: '100%',
        height: '100%',
        top: 0,
        left: 0,
        borderRadius: '50%',
        background: 'conic-gradient(from -90deg, #ffff00 0deg, #ffff0080 15deg, transparent 15deg)',
    },
    speedometerCenter: {
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        textAlign: 'center',
        zIndex: 10,
    },
    speedText: {
        fontSize: 24,
        color: 'white',
        fontWeight: 'bold',
        textShadow: '0 0 5px rgba(0, 0, 0, 0.8)',
        lineHeight: 1,
        marginBottom: 4,
        '& .filler': {
            color: 'rgba(255, 255, 255, 0.5)',
        },
    },
    speedMeasure: {
        fontSize: 10,
        color: 'rgba(255, 255, 255, 0.8)',
        textShadow: '0 0 3px rgba(0, 0, 0, 0.8)',
    },
    gearText: {
        fontSize: 14,
        color: 'white',
        fontWeight: 'bold',
        textShadow: '0 0 5px rgba(0, 0, 0, 0.8)',
        marginTop: 4,
        lineHeight: 1,
    },
    speedTextOff: {
        fontSize: 24,
        color: theme.palette.primary.main,
        textTransform: 'uppercase',
        fontWeight: 'bold',
        textShadow: '0 0 5px rgba(0, 0, 0, 0.8)',
    },
    versionText: {
        fontSize: 10,
        color: 'rgba(255, 255, 255, 0.7)',
        textShadow: '0 0 3px rgba(0, 0, 0, 0.8)',
        marginTop: 8,
        fontFamily: 'Arial, sans-serif',
    },
    icons: {
        display: 'flex',
        gridGap: 0,
        justifyContent: 'center',
    },
    seatbeltIcon: {
        fontSize: 25,
        color: theme.palette.warning.dark,
        animation: '$flash linear 1s infinite',
    },
    checkEngine: {
        margin: '0 30px',
        fontSize: 25,
        color: theme.palette.warning.dark,
        animation: '$flash linear 1s infinite',
    },
    cruiseIcon: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.primary.main,
    },
    fuel100: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.success.dark,
    },
    fuel75: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.success.main,
    },
    fuel50: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.warning.main,
    },
    fuel25: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.error.main,
        animation: '$flash linear 1.5s infinite',
    },
    fuel10: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.error.main,
        animation: '$flash linear 1s infinite',
    },
    fuel0: {
        margin: '0 15px',
        fontSize: 25,
        color: theme.palette.error.main,
        animation: '$flash linear 0.5s infinite',
    },
    iconWrapper: {
        position: 'relative',
        height: 50,
        width: 50,
        '&.low': {
            animation: '$flash linear 0.5s infinite',
        },
    },
    iconProg: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 'auto',
        zIndex: 5,
    },
    iconAvatar: {
        position: 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 'auto',
        background: theme.palette.secondary.dark,
        '& svg': {
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            margin: 'auto',
            color: theme.palette.text.main,
        },
    },
    '@keyframes flash': {
        '0%': {
            opacity: 1,
        },
        '50%': {
            opacity: 0.1,
        },
        '100%': {
            opacity: 1,
        },
    },
}));

export default () => {
    const classes = useStyles();

    const config = useSelector((state) => state.hud.config);
    const showing = useSelector((state) => state.vehicle.showing);
    const ignition = useSelector((state) => state.vehicle.ignition);
    const speed = useSelector((state) => state.vehicle.speed);
    const speedMeasure = useSelector((state) => state.vehicle.speedMeasure);
    const seatbelt = useSelector((state) => state.vehicle.seatbelt);
    const checkEngine = useSelector(state => state.vehicle.checkEngine);
    const seatbeltHide = useSelector((state) => state.vehicle.seatbeltHide);
    const cruise = useSelector((state) => state.vehicle.cruise);
    const [speedStr, setSpeedStr] = useState(speed.toString());
    const gear = useSelector((state) => state.vehicle.gear) || 1;

    useEffect(() => {
        if (speed === 0) {
            setSpeedStr(`<span class="filler">000</span>`);
        } else if (speed < 10) {
            setSpeedStr(`<span class="filler">00</span>${speed.toString()}`);
        } else if (speed < 100) {
            setSpeedStr(`<span class="filler">0</span>${speed.toString()}`);
        } else {
            setSpeedStr(speed.toString());
        }
    }, [speed]);

    // Generate numbers 1-8 around the circle
    const renderNumbers = () => {
        const numbers = [];
        const radius = 45;
        const centerX = 60;
        const centerY = 60;
        
        for (let i = 1; i <= 8; i++) {
            const angle = (i - 1) * (360 / 8) - 90; // Start from top
            const radian = (angle * Math.PI) / 180;
            const x = centerX + radius * Math.cos(radian);
            const y = centerY + radius * Math.sin(radian);
            
            numbers.push(
                <span
                    key={i}
                    className={classes.speedometerNumber}
                    style={{
                        left: `${x}px`,
                        top: `${y}px`,
                        transform: 'translate(-50%, -50%)',
                    }}
                >
                    {i}
                </span>
            );
        }
        return numbers;
    };

    return (
        <Fade in={showing}>
            <div className={classes.wrapper}>
                {ignition ? (
                    <>
                        <div className={classes.speedometer}>
                            <div className={classes.speedometerCircle}></div>
                            <div className={classes.speedometerNumbers}>
                                {renderNumbers()}
                            </div>
                            {speed > 0 && speed < 20 && (
                                <div className={classes.speedometerArc}></div>
                            )}
                            <div className={classes.speedometerCenter}>
                                <div className={classes.speedText}>
                                    {ReactHtmlParser(speedStr)}
                                </div>
                                <div className={classes.speedMeasure}>
                                    {speedMeasure}
                                </div>
                                <div className={classes.gearText}>
                                    {gear}
                                </div>
                            </div>
                        </div>
                        <div className={classes.versionText}>
                            FiveM* (b3095) Beta
                        </div>
                    </>
                ) : (
                    <span className={classes.speedTextOff}>Off</span>
                )}
            </div>
        </Fade>
    );
};
