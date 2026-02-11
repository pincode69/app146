import React from 'react';
import { Path, Rect, Svg } from 'react-native-svg';

export function ArrowBackIcon() {
    return(
        <Svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <Rect x="0.5" y="0.5" width="27" height="27" rx="5.5" stroke="#CCC7C2"/>
            <Path fillRule="evenodd" clipRule="evenodd" d="M17.08 7.99354C16.7534 7.66687 16.2267 7.66687 15.9 7.99354L10.36 13.5335C10.1 13.7935 10.1 14.2135 10.36 14.4735L15.9 20.0135C16.2267 20.3402 16.7534 20.3402 17.08 20.0135C17.4067 19.6869 17.4067 19.1602 17.08 18.8335L12.2534 14.0002L17.0867 9.16687C17.4067 8.84687 17.4067 8.31354 17.08 7.99354Z" fill="#1D1D1D"/>
        </Svg>
    )
}