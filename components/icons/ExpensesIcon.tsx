import React from 'react';
import { Path, Svg } from 'react-native-svg';

export function ExpensesIcon({color}: {color: string}) {
    return(
        <Svg width="20" height="19" viewBox="0 0 20 19" fill="none">
            <Path fillRule="evenodd" clipRule="evenodd" d="M7.125 13.5V5.5C7.125 4.4 8.015 3.5 9.125 3.5H18.125V2.5C18.125 1.4 17.225 0.5 16.125 0.5H2.125C1.015 0.5 0.125 1.4 0.125 2.5V16.5C0.125 17.6 1.015 18.5 2.125 18.5H16.125C17.225 18.5 18.125 17.6 18.125 16.5V15.5H9.125C8.015 15.5 7.125 14.6 7.125 13.5ZM10.125 5.5C9.575 5.5 9.125 5.95 9.125 6.5V12.5C9.125 13.05 9.575 13.5 10.125 13.5H19.125V5.5H10.125ZM13.125 11C12.295 11 11.625 10.33 11.625 9.5C11.625 8.67 12.295 8 13.125 8C13.955 8 14.625 8.67 14.625 9.5C14.625 10.33 13.955 11 13.125 11Z" fill={color}/>
        </Svg>
    )
}