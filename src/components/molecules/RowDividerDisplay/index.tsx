import { Col, Row, Tooltip, Select } from 'antd';
import { useIntl } from 'react-intl';
import { SelectProps } from 'antd/lib';

import IntlMessages from '@crema/utility/IntlMessages';
import AppText from 'components/atoms/AppText';
import AppTag from 'components/atoms/AppTag';

import styles from './index.module.scss';
import AvatarGroupDisplay from '../AvatarGroupDisplay';
type RowDisplayType = {
  labelId: string;
  valueId: string;
  isTag?: boolean;
  color?: string;
  ellipsis?: boolean;
  arrObj?: any;
  isAvatar?: boolean;
  avatarGroup?: any;
};
type TagRender = SelectProps['tagRender'];

const RowDividerDisplay = (props: RowDisplayType) => {
  const { messages } = useIntl();
  const {
    labelId,
    valueId,
    isTag = false,
    color,
    ellipsis = true,
    arrObj = [],
    isAvatar = false,
    avatarGroup,
  } = props;
  const valueIdToArr = valueId?.split(',');
  const valueSelect = arrObj?.map((item: any) => {
    return {
      value: item.name,
      label: item.name,
    };
  });

  const tagRender: TagRender = (props) => {
    const { label, value } = props;
    const colorObj = arrObj?.find(
      (item: any) => item.name === value || item.code === value,
    );
    return (
      <>
        <AppTag
          closeIcon={null}
          className={styles.tag_custom}
          closable={null}
          title={label.toString()}
          color={colorObj?.color}
        />
      </>
    );
  };
  return (
    <Row className={styles.col_item} wrap={false}>
      <Col
        xs={12}
        style={{ textAlign: 'left' }}
        className={styles.col_left}
        flex={'auto'}
      >
        <Tooltip
          title={
            labelId
              ? messages[labelId]
                ? (messages[labelId] as string)
                : labelId
              : null
          }
        >
          <AppText ellipsis type="secondary">
            <IntlMessages id={labelId || '-'} />
          </AppText>
        </Tooltip>
      </Col>
      <Col
        xs={12}
        className={styles.col_right}
        flex={'auto'}
        style={{ textAlign: 'right' }}
      >
        {isAvatar ? (
          <AvatarGroupDisplay
            items={[avatarGroup]}
            maxCount={1}
            justify="end"
          />
        ) : (
          <>
            {valueIdToArr?.length > 1 && isTag ? (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'row',
                  gap: 4,
                  justifyContent: 'end',
                }}
              >
                <Select
                  value={valueSelect}
                  mode="multiple"
                  style={{ width: '100%', height: '22px' }}
                  allowClear={false}
                  open={false}
                  showSearch={false}
                  maxTagCount={'responsive'}
                  className={styles.app_select_tag_custom}
                  showArrow={false}
                  tagRender={tagRender}
                  {...props}
                />
              </div>
            ) : (
              <Tooltip
                title={
                  valueId
                    ? messages[valueId]
                      ? (messages[valueId] as string)
                      : valueId
                    : null
                }
              >
                {isTag ? (
                  <AppTag
                    title={valueId || '-'}
                    color={color}
                    style={{ margin: '-4px 0 -1px -4px', borderRadius: 12 }}
                  />
                ) : (
                  <AppText ellipsis={ellipsis} style={{ textAlign: 'left' }}>
                    <IntlMessages id={valueId || '-'} />
                  </AppText>
                )}
              </Tooltip>
            )}
          </>
        )}
      </Col>
    </Row>
  );
};

export default RowDividerDisplay;
