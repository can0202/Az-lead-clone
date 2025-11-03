import {
  backgroundDark,
  backgroundGradient,
  backgroundLight,
  textDark,
  textLight,
} from './defaultConfig';

import image1 from 'assets/image/1.jpg';
import image2 from 'assets/image/2.jpg';
import image3 from 'assets/image/3.jpg';
import image4 from 'assets/image/4.jpg';
import image5 from 'assets/image/5.jpg';
import image6 from 'assets/image/6.jpg';

export type ThemeImageBackgroundType = {
  mode: string;
  secondary: { main: string };
  backgroundImage: { default: string; url: string };
  text: { secondary: string; hint?: string; disabled: string; primary: string };
  title: string;
  primary: { main: string };
};

const themeImageBackgroundSets: ThemeImageBackgroundType[] = [
  {
    mode: 'light',
    primary: {
      main: '#0A8FDC',
    },
    secondary: {
      main: '#F04F47',
    },
    backgroundImage: {
      url: image1.src,
      default: '#EFF0F2',
    },
    text: textLight,
    title: 'Mẫu 1',
  },
  {
    mode: 'light',
    primary: {
      main: '#6E3A4B',
    },
    secondary: {
      main: '#D38C48',
    },
    backgroundImage: {
      url: image2.src,
      default: '#EFF0F2',
    },
    text: textLight,
    title: 'Mẫu 2',
  },
  {
    mode: 'light',
    primary: {
      main: '#079CE9',
    },
    secondary: {
      main: '#232EC0',
    },
    backgroundImage: {
      url: image3.src,
      default: '#EFF0F2',
    },
    text: textLight,
    title: 'Mẫu 3',
  },
  {
    mode: 'light',
    primary: {
      main: '#1B9E85',
    },
    secondary: {
      main: '#FF916E',
    },
    backgroundImage: {
      url: image4.src,
      default: '#EFF0F2',
    },
    text: textLight,
    title: 'Mẫu 4',
  },
  {
    mode: 'light',
    primary: {
      main: '#905EAE',
    },
    secondary: {
      main: '#2D755A',
    },
    backgroundImage: {
      url: image5.src,
      default: '#EFF0F2',
    },
    text: textLight,
    title: 'Mẫu 5',
  },
  {
    mode: 'light',
    primary: {
      main: '#266BB0',
    },
    secondary: {
      main: '#587527',
    },
    backgroundImage: {
      url: image6.src,
      default: '#EFF0F2',
    },
    text: textLight,
    title: 'Mẫu 6',
  },
];
export default themeImageBackgroundSets;
