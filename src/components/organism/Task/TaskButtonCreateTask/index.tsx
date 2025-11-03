import React from 'react';
import { useIntl } from 'react-intl';

import AppButton from 'components/atoms/AppButton';

type TaskButtonViewProps = {
  handleOpenFormModal: any;
};

const TaskButtonCreateTask = (props: TaskButtonViewProps) => {
  const { handleOpenFormModal } = props;
  const { messages } = useIntl();
  return (
    <>
      <AppButton type="primary" onClick={handleOpenFormModal}>
        {messages['common.create'] as string}
      </AppButton>
    </>
  );
};

export default TaskButtonCreateTask;
