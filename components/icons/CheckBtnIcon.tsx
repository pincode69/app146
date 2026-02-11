import React from 'react';
import { Path, Rect, Svg } from 'react-native-svg';

export function CheckBtnIcon() {
    return (
       <Svg width="32" height="32" viewBox="0 0 32 32" fill="none">
            <Rect x="1" y="1" width="30" height="30" rx="15" stroke="#848484" strokeWidth="2"/>
            <Path fillRule="evenodd" clipRule="evenodd" d="M13.0001 20.1998L9.50012 16.6998C9.11012 16.3098 8.49012 16.3098 8.10012 16.6998C7.71012 17.0898 7.71012 17.7098 8.10012 18.0998L12.2901 22.2898C12.6801 22.6798 13.3101 22.6798 13.7001 22.2898L24.3001 11.6998C24.6901 11.3098 24.6901 10.6898 24.3001 10.2998C23.9101 9.90982 23.2901 9.90982 22.9001 10.2998L13.0001 20.1998Z" fill="#848484"/>
        </Svg>
    )
}