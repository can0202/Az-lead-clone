import { Col, Row } from 'antd';
import { memo } from 'react';
import { useDispatch } from 'react-redux';

import AppCardInfo from 'components/molecules/AppCardInfo';
import { SELECT_WORKSPACE } from 'types/actions/Common.action';

type PropsTypes = {
  selectedWorkspace?: any;
  cardItems: Array<any>;
  setSelectedWorkspace: (item: any) => void;
};
const Workspaces = (props: PropsTypes) => {
  const { cardItems, selectedWorkspace, setSelectedWorkspace } = props;
  const dispatch = useDispatch();
  return (
    <Row gutter={[0, 12]} className="workspace">
      {cardItems?.map((item: any, index: number) => {
        const title = `${item?.name || item?.phone || ''}`;
        return (
          <Col xs={24} key={index}>
            <AppCardInfo
              item={item}
              isActive={selectedWorkspace?.id === item.id}
              imageUrl={item?.avatar}
              title={title}
              name={item?.name}
              onClick={() => {
                setSelectedWorkspace(item);
                dispatch({
                  type: SELECT_WORKSPACE,
                  payload: {
                    selectWorkspace: item,
                  },
                });
              }}
            />
          </Col>
        );
      })}
    </Row>
  );
};

export default memo(Workspaces);
