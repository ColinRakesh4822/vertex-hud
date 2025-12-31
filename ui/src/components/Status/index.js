import React from 'react';
import { useSelector } from 'react-redux';
import { useTheme } from '@mui/material';
import { makeStyles, withTheme } from '@mui/styles';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { CSSTransition, TransitionGroup } from 'react-transition-group';

const useStyles = makeStyles((theme) => ({
    status: {
        position: 'absolute',
        fontSize: 30,
        width: 'fit-content',
        maxWidth: '20%',
        textAlign: 'left',
        filter: 'drop-shadow(0 0 2px #000000)',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        display: 'flex',
        left: 20,
        bottom: 20,
        flexDirection: 'column',
        gap: 8,
        zIndex: 100,
    },
    statusItem: {
        display: 'flex',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 12,
    },
    iconWrapper: {
        position: 'relative',
        height: 20,
        width: 180,
        '&.low': {
            animation: '$flash linear 1s infinite',
        },
    },
    iconProg: {
        position: 'absolute',
        height: 5,
        left: 0,
        right: 0,
        bottom: 0,
        margin: 'auto',
        zIndex: 5,
    },
    barBg: {
        position: 'absolute',
        height: 12,
        left: 0,
        right: 0,
        top: 0,
        bottom: 0,
        margin: 'auto',
        zIndex: 5,
        boxShadow: '0 0 5px rgba(0, 0, 0, 0.8)',
        background: 'rgba(0, 0, 0, 0.3)',
        borderRadius: 2,
    },
    bar: {
        maxWidth: '100%',
        height: '100%',
        transition: 'width ease-in 0.15s',
        borderRadius: 4,
    },
    iconAvatar: {
        position: 'relative',
        width: 20,
        height: 20,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        '& svg, & span': {
            fontSize: 14,
            textShadow: '0 0 3px rgba(0, 0, 0, 0.8)',
            color: 'white',
        },
    },
    errorIcon: {
        color: theme.palette.error.light,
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

export default withTheme(() => {
    const classes = useStyles();
    const theme = useTheme();

    const config = useSelector((state) => state.hud.config);
    const inVeh = useSelector((state) => state.vehicle.showing);
    const isDead = useSelector((state) => state.status.isDead);
    const health = useSelector((state) => state.status.health);
    const armor = useSelector((state) => state.status.armor);
    const statuses = useSelector((state) => state.status.statuses);
    const fuelHide = useSelector((state) => state.vehicle.fuelHide);
    const fuel = useSelector((state) => state.vehicle.fuel);

    const GetFuel = () => {
        if (!inVeh || fuelHide) return null;
        return (
            <CSSTransition key="fuel" timeout={500} classNames="fade">
                <div className={classes.statusItem}>
                    {(config.statusIcons || config.statusNumbers) && (
                        <div className={classes.iconAvatar}>
                            {config.statusNumbers ? (
                                <span>{fuel}</span>
                            ) : (
                                <FontAwesomeIcon icon="gas-pump" />
                            )}
                        </div>
                    )}
                    <div
                        className={`${classes.iconWrapper}${
                            fuel <= 10 ? ' low' : ''
                        }`}
                    >
                        <div className={classes.barBg}>
                            <div
                                className={classes.bar}
                                style={{
                                    background: theme.palette.warning.main,
                                    width: `${fuel}%`,
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            </CSSTransition>
        );
    };

    const GetHealth = () => {
        if (isDead) {
            return (
                <CSSTransition key="health" timeout={500} classNames="fade">
                    <div className={classes.statusItem}>
                        {(config.statusIcons || config.statusNumbers) && (
                            <div className={classes.iconAvatar}>
                                <FontAwesomeIcon icon="skull-crossbones" />
                            </div>
                        )}
                        <div className={classes.iconWrapper}>
                            <div className={classes.barBg}>
                                <div
                                    className={classes.bar}
                                    style={{
                                        background: 'white',
                                        width: `100%`,
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </CSSTransition>
            );
        } else {
            return (
                <CSSTransition key="health" timeout={500} classNames="fade">
                    <div className={classes.statusItem}>
                        {(config.statusIcons || config.statusNumbers) && (
                            <div className={classes.iconAvatar}>
                                {config.statusNumbers ? (
                                    <span>{health}</span>
                                ) : (
                                    <FontAwesomeIcon icon="heart" />
                                )}
                            </div>
                        )}
                        <div
                            className={`${classes.iconWrapper}${
                                health <= 10 ? ' low' : ''
                            }`}
                        >
                            <div className={classes.barBg}>
                                <div
                                    className={classes.bar}
                                style={{
                                    background: '#00ff00',
                                    width: `${health}%`,
                                    height: '100%',
                                }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </CSSTransition>
            );
        }
    };

    const GetArmor = () => {
        if (armor <= 0 || isDead) return null;
        return (
            <CSSTransition key="armor" timeout={500} classNames="fade">
                <div className={classes.statusItem}>
                    {(config.statusIcons || config.statusNumbers) && (
                        <div className={classes.iconAvatar}>
                            {config.statusNumbers ? (
                                <span>{armor}</span>
                            ) : (
                                <FontAwesomeIcon icon="shield" />
                            )}
                        </div>
                    )}
                    <div className={classes.iconWrapper}>
                        <div className={classes.barBg}>
                            <div
                                className={classes.bar}
                                style={{
                                    background: '#00aaff',
                                    width: `${armor}%`,
                                    height: '100%',
                                }}
                            ></div>
                        </div>
                    </div>
                </div>
            </CSSTransition>
        );
    };

    const elements = statuses
        .sort((a, b) => a.options.id - b.options.id)
        .map((status, i) => {
            if (
                (status.value >= 90 && status?.options?.hideHigh) ||
                (status.value == 0 && status?.options?.hideZero) ||
                (isDead && !status?.options?.visibleWhileDead)
            )
                return null;

            return (
                <CSSTransition
                    key={`status-${i}`}
                    timeout={500}
                    classNames="fade"
                >
                    <div className={classes.statusItem}>
                        {(config.statusIcons || config.statusNumbers) && (
                            <div className={classes.iconAvatar}>
                                {config.statusNumbers ? (
                                    <span>{status.value}</span>
                                ) : (
                                    <FontAwesomeIcon
                                        icon={status.icon ?? 'question'}
                                    />
                                )}
                            </div>
                        )}
                        <div
                            className={`${classes.iconWrapper}${
                                ((!status.inverted && status.value <= 10) ||
                                    (status.inverted && status.value >= 90)) &&
                                status.flash
                                    ? ' low'
                                    : ''
                            }`}
                        >
                            <div className={classes.barBg}>
                                <div
                                    className={classes.bar}
                                    style={{
                                        background: status.color
                                            ? status.color
                                            : theme.palette.text.main,
                                        width: `${status.value}%`,
                                    }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </CSSTransition>
            );
        });

    // Order: Armor (blue) on top, then Health (green) below - matching the image
    elements.unshift(GetHealth());
    elements.unshift(GetArmor());

    return (
        <TransitionGroup className={classes.status}>{elements}</TransitionGroup>
    );
});
