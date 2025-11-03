import IntlMessages from '@crema/utility/IntlMessages';
import { Col, Row } from 'antd';
import ThemeColor from './ThemeColor';
import ThemeBackground from './ThemeBackground';
import { memo, useCallback, useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  onDeleteColor,
  onGetConfigDisplaySettings,
} from 'redux/actions/ConfigSettings';
import { AppConfigType } from '../types';
import AppLoader from '@crema/components/AppLoader';
import styles from './style.module.scss';
import AppTypo from 'components/atoms/AppTypo';
type DiplaySettingsType = {
  activeKey: string;
  handleChangeSubmitData: (key: AppConfigType, data: any) => void;
  setSubmitDataDefault: (data: any) => void;
};
const DiplaySettings = (props: DiplaySettingsType) => {
  const { activeKey, handleChangeSubmitData, setSubmitDataDefault } = props;
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [colorSets, setColorSets] = useState<any>([]);
  const [backgrounds, setBackgrounds] = useState<any>([]);
  useEffect(() => {
    if (activeKey !== AppConfigType.DISPLAY) {
      return;
    }
    const fetchDisplaySettings = async () => {
      setLoading(true);
      const res: any = await dispatch(onGetConfigDisplaySettings());
      const backgrounds = res?.imageBackgroundSets || [];
      const colors: Array<any> = [
        {
          color: '#FFFFFF',
          isCustom: true,
        },
        ...(res?.colorSets || []),
      ];
      setSubmitDataDefault((pre) => ({
        ...pre,
        display: {
          code: res?.current?.code,
          color: '',
        },
      }));
      handleChangeSubmitData(AppConfigType.DISPLAY, {
        code: res?.current?.code,
        color: '',
      });
      setColorSets(colors);
      setBackgrounds(backgrounds);
      setLoading(false);
    };
    fetchDisplaySettings();
  }, [activeKey]);

  const handleDeleteColor = useCallback(
    async (code: string) => {
      const rollbackColors = colorSets;
      const newColors = colorSets.filter((color: any) => color.code !== code);
      setColorSets(newColors);
      const res: any = await dispatch(onDeleteColor(code));
      if (!res) {
        setColorSets(rollbackColors);
      }
    },
    [colorSets],
  );

  return (
    <div className={styles.settings_display}>
      <Row gutter={[0, 24]}>
        <Col xs={24}>
          <AppTypo variant="p-lg-semi">
            <IntlMessages id="common.displaySettings" />
          </AppTypo>
        </Col>
        <Col xs={24}>
          <ThemeColor
            colorSets={colorSets}
            handleChangeSubmitData={handleChangeSubmitData}
            handleDeleteColor={handleDeleteColor}
          />
        </Col>
        <Col xs={24}>
          <ThemeBackground
            backgrounds={backgrounds}
            handleChangeSubmitData={handleChangeSubmitData}
          />
        </Col>
      </Row>
    </div>
  );
};

export default memo(DiplaySettings);
