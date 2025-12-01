import { defaultTheme } from 'react-admin';

export const darkTheme = {
    ...defaultTheme,
    palette: {
        mode: 'dark' as const,
    },
};

export const lightTheme = {
    ...defaultTheme,
    palette: {
        mode: 'light' as const,
    },
};
