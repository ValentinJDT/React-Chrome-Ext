import React, { Dispatch } from 'react';

interface SettingsContextType {
    setClassName: (content: string) => void;
    setSize: (x: number | string, y: number | string) => void;
    setX: (value: number | string) => void;
    setY: (value: number | string) => void;
    x: number | string;
    y: number | string;
}

const SettingsContext = React.createContext<SettingsContextType>({
    setClassName: (content: string) => {},
    setSize: (x: number | string, y: number | string) => {},
    setX: (value: number | string) => {},
    setY: (value: number | string) => {},
    x: "10em",
    y: "10em",
});

export default SettingsContext;