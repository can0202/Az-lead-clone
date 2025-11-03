import React from 'react';
import { useThemeContext } from '@crema/context/AppContextProvider/ThemeContextProvider';
import { StyledColorBody, StyledColorCheckboxWrapper } from './index.styled';
import { ThemeImageBackgroundType } from '@crema/constants/ImageBackgroundSets';
import AppCheckbox from 'components/atoms/AppCheckbox';

type ImageBackgroundCellProps = {
  themeImageBackgroundSet: ThemeImageBackgroundType;
  updateThemeImageBackground: (colorSet: ThemeImageBackgroundType) => void;
};
const ImageBackgroundCell: React.FC<ImageBackgroundCellProps> = ({
  themeImageBackgroundSet,
  updateThemeImageBackground,
}) => {
  const { theme } = useThemeContext();

  return (
    <div
      onClick={() => {
        updateThemeImageBackground(themeImageBackgroundSet);
      }}
    >
      <StyledColorBody
        style={{
          backgroundImage: `url(${themeImageBackgroundSet.backgroundImage.url})`,
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover',
          willChange: 'transform',
          backgroundAttachment: 'scroll',
        }}
      >
        {theme.palette.backgroundImage?.url ===
          themeImageBackgroundSet.backgroundImage?.url && !theme.isCustom ? (
          <StyledColorCheckboxWrapper>
            <AppCheckbox style={{ width: 20 }} checked={true} />
          </StyledColorCheckboxWrapper>
        ) : null}
      </StyledColorBody>
    </div>
  );
};

export default ImageBackgroundCell;
