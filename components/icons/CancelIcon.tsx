import React from 'react';
import { Path, Rect, Svg } from 'react-native-svg';

export function CancelIcon() {
    return(
        <Svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <Rect x="0.5" y="0.5" width="27" height="27" rx="5.5" stroke="#CCC7C2"/>
            <Path fillRule="evenodd" clipRule="evenodd" d="M18.2 9.80665C17.94 9.54665 17.52 9.54665 17.26 9.80665L14 13.06L10.74 9.79998C10.48 9.53998 10.06 9.53998 9.79998 9.79998C9.53998 10.06 9.53998 10.48 9.79998 10.74L13.06 14L9.79998 17.26C9.53998 17.52 9.53998 17.94 9.79998 18.2C10.06 18.46 10.48 18.46 10.74 18.2L14 14.94L17.26 18.2C17.52 18.46 17.94 18.46 18.2 18.2C18.46 17.94 18.46 17.52 18.2 17.26L14.94 14L18.2 10.74C18.4533 10.4866 18.4533 10.06 18.2 9.80665Z" fill="#1D1D1D"/>
        </Svg>
    )
}