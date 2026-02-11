import React from 'react';
import { Path, Svg } from 'react-native-svg';

export function ReviewIcon({color}: {color: string}) {
    return(
        <Svg width="21" height="21" viewBox="0 0 21 21" fill="none">
            <Path fillRule="evenodd" clipRule="evenodd" d="M10.875 9.4C10.265 9.4 9.775 9.89 9.775 10.5C9.775 11.11 10.265 11.6 10.875 11.6C11.485 11.6 11.975 11.11 11.975 10.5C11.975 9.89 11.485 9.4 10.875 9.4ZM10.875 0.5C5.355 0.5 0.875 4.98 0.875 10.5C0.875 16.02 5.355 20.5 10.875 20.5C16.395 20.5 20.875 16.02 20.875 10.5C20.875 4.98 16.395 0.5 10.875 0.5ZM13.065 12.69L4.875 16.5L8.685 8.31L16.875 4.5L13.065 12.69Z" fill={color}/>
        </Svg>
    )
}