import React, { useCallback } from 'react';
import {
  useThemeActionsContext,
  useThemeContext,
} from '@crema/context/AppContextProvider/ThemeContextProvider';
import themeColorSets, { ThemeColorType } from '@crema/constants/ColorSets';
import themeImageBackgroundSets, {
  ThemeImageBackgroundType,
} from '@crema/constants/ImageBackgroundSets';
import AppGrid from '@crema/components/AppGrid';
import ImageBackgroundCell from '@crema/components/AppThemeSetting/ImageBackgroundCell';
import { Col, Row } from 'antd';
import AppParagraph from 'components/atoms/AppPharagraph';
import IntlMessages from '@crema/utility/IntlMessages';
import { AppConfigType } from '../../types';
type PropsType = {
  backgrounds: Array<any>;
  handleChangeSubmitData: (key: AppConfigType, data: any) => void;
};
const ThemeBackground = (props: PropsType) => {
  const { handleChangeSubmitData, backgrounds } = props;
  const { theme } = useThemeContext();
  const { updateTheme } = useThemeActionsContext();

  const updateThemeImageBackground = useCallback(
    async (colorSet: ThemeImageBackgroundType & ThemeColorType) => {
      theme.palette.backgroundImage = colorSet.backgroundImage;
      theme.isCustom = false;
      theme.code = colorSet.code;
      // Các giá trị này lấy theo mặc định, sau này BE sẽ trả về
      // theme.palette.primary.main = colorSet.primary.main;
      // theme.palette.secondary.main = colorSet.secondary.main;
      // theme.palette.mode = colorSet.mode;
      // theme.palette.text = colorSet.text;
      updateTheme({ ...theme });
      handleChangeSubmitData(AppConfigType.DISPLAY, {
        code: colorSet.code,
        color: '',
      });
    },
    [],
  );
  return (
    <AppGrid
      data={backgrounds}
      itemPadding={6}
      responsive={{
        xs: 2,
        sm: 2,
        md: 3,
        lg: 4,
        xl: 4,
      }}
      renderItem={(imageSet, index) => (
        <ImageBackgroundCell
          key={index}
          updateThemeImageBackground={updateThemeImageBackground}
          themeImageBackgroundSet={imageSet}
        />
      )}
    />
  );
};

export default ThemeBackground;
