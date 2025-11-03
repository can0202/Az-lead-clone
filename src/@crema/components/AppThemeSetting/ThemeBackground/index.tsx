import React from 'react';
import CustomColorCell from '../ColorCell';
import {
  useThemeActionsContext,
  useThemeContext,
} from '@crema/context/AppContextProvider/ThemeContextProvider';
import AppGrid from '../../AppGrid';
import {
  StyledThemeBackgroundSetting,
  StyledThemeBackgroundSettingTitle,
} from './index.styled';
import { ThemeColorType } from '@crema/constants/ColorSets';
import themeImageBackgroundSets, {
  ThemeImageBackgroundType,
} from '@crema/constants/ImageBackgroundSets';
import ImageBackgroundCell from '../ImageBackgroundCell';

const ThemeBackground = () => {
  const { theme } = useThemeContext();

  const { updateTheme } = useThemeActionsContext();

  const updateThemeImageBackground = (
    colorSet: ThemeImageBackgroundType & ThemeColorType,
  ) => {
    theme.palette.primary.main = colorSet.primary.main;
    theme.palette.secondary.main = colorSet.secondary.main;
    theme.palette.backgroundImage = colorSet.backgroundImage;
    // theme.palette.background = 'unset';
    theme.palette.mode = colorSet.mode;
    theme.palette.text = colorSet.text;

    updateTheme({ ...theme });
  };
  return (
    <StyledThemeBackgroundSetting>
      <StyledThemeBackgroundSettingTitle>
        Hình nền
      </StyledThemeBackgroundSettingTitle>
      <AppGrid
        data={themeImageBackgroundSets}
        itemPadding={5}
        responsive={{
          xs: 1,
          sm: 2,
        }}
        renderItem={(imageSet, index) => (
          <ImageBackgroundCell
            key={index}
            updateThemeImageBackground={updateThemeImageBackground}
            themeImageBackgroundSet={imageSet}
          />
        )}
      />
    </StyledThemeBackgroundSetting>
  );
};

export default ThemeBackground;
