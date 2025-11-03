import Board from '@asseinfo/react-kanban';
import { Card, Col, Row, Skeleton } from 'antd';
import { memo } from 'react';
type PropsType = {
  laneNumber?: number;
};
const KanbanLoading = (props: PropsType) => {
  const { laneNumber = 5 } = props;
  const columns = [];
  for (let i = 0; i < laneNumber; i++) {
    columns.push({
      id: i + 1,
      title: '',
      cards: [
        {
          id: 1,
          title: '',
          loading: true,
        },
        {
          id: 2,
          title: '',
          loading: true,
        },
      ],
    });
  }
  const loadingBoard = {
    columns: columns,
  };
  return (
    <Board
      renderCard={(card, column) => {
        return (
          <Card
            bordered={false}
            style={{
              minWidth: laneNumber == 5 ? '286px' : '364px',
              cursor: 'pointer',
              maxWidth: '100%',
            }}
          >
            <Row gutter={[0, 10]}>
              <Col xs={24}>
                <Skeleton paragraph={{ rows: 2 }} active />
              </Col>
            </Row>
          </Card>
        );
      }}
    >
      {loadingBoard}
    </Board>
  );
};

export default memo(KanbanLoading);
