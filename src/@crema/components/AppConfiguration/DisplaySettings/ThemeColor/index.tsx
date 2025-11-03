import AppGrid from '@crema/components/AppGrid';
import CustomColorCell from '@crema/components/AppThemeSetting/ColorCell';
import { ThemeColorType } from '@crema/constants/ColorSets';
import {
  useThemeActionsContext,
  useThemeContext,
} from '@crema/context/AppContextProvider/ThemeContextProvider';
import IntlMessages from '@crema/utility/IntlMessages';
import { Button, Col, ColorPicker, Row } from 'antd';
import AppCheckbox from 'components/atoms/AppCheckbox';
import AppParagraph from 'components/atoms/AppPharagraph';
import { memo, useMemo, useState } from 'react';
import { AppConfigType } from '../../types';

import styles from '../style.module.scss';
type PropsType = {
  colorSets: Array<any>;
  handleDeleteColor: (code: string) => void;
  handleChangeSubmitData: (key: AppConfigType, data: any) => void;
};
const ThemeColor = (props: PropsType) => {
  const { colorSets, handleDeleteColor, handleChangeSubmitData } = props;
  const { theme } = useThemeContext();
  const [color, setColor] = useState<any>('#fff');
  const bgColor = useMemo(
    () => (typeof color === 'string' ? color : color.toHexString()),
    [color],
  );
  const btnStyle = {
    backgroundColor: bgColor,
  };

  const { updateTheme } = useThemeActionsContext();
  const updateThemeColors = async (colorSet: ThemeColorType) => {
    theme.code = colorSet.code;
    theme.palette.background = colorSet.background;
    theme.palette.backgroundImage = '';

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
  };

  const updateThemeColorByPicker = async (color: string) => {
    theme.palette.background = {
      ...theme.palette.background,
      paper: color,
    };
    theme.palette.backgroundImage = '';
    theme.code = 'custom';
    updateTheme({ ...theme });
    handleChangeSubmitData(AppConfigType.DISPLAY, {
      color: color,
      code: '',
    });
  };

  return (
    <Row gutter={[8, 8]}>
      <Col xs={24}>
        <AppParagraph style={{ marginBottom: 8 }}>
          <IntlMessages id="common.chooseBackgroundColor"></IntlMessages>
        </AppParagraph>
      </Col>
      <Col xs={24} className={styles.color_picker}>
        <AppGrid
          data={colorSets}
          itemPadding={6}
          responsive={{
            xs: 2,
            sm: 2,
            md: 3,
            lg: 4,
            xl: 4,
          }}
          renderItem={(colorSet, index) =>
            colorSet.color ? (
              <ColorPicker
                value={color}
                onChangeComplete={(color) => {
                  updateThemeColorByPicker(color.toHexString());
                }}
                onChange={(color) => {
                  setColor(color);
                }}
                style={{
                  width: '100%',
                  display: 'relative',
                }}
              >
                <Button
                  type="primary"
                  className={styles.btn_style}
                  style={btnStyle}
                >
                  <svg
                    width="24"
                    height="24"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 4V20M20 12C20 12 11.0294 12 4 12"
                      stroke="#6C6868"
                      stroke-width="1.5"
                      stroke-linecap="round"
                    />
                  </svg>
                  <label className="label">Tự chọn màu</label>
                  {theme?.code === 'custom' && (
                    <AppCheckbox
                      checked={true}
                      style={{
                        position: 'absolute',
                        right: '6px',
                        top: '2px',
                      }}
                    ></AppCheckbox>
                  )}
                </Button>
              </ColorPicker>
            ) : (
              <CustomColorCell
                key={index}
                updateThemeColors={updateThemeColors}
                themeColorSet={colorSet}
                handleDeleteColor={handleDeleteColor}
              />
            )
          }
        />
      </Col>
    </Row>
  );
};

export default memo(ThemeColor);
