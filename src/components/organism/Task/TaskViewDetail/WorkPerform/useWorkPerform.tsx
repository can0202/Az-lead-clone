import { useEffect, useState } from 'react';

import { getOptionsByValues } from 'utils/ObjectHelper';

const useWorkPerform = (detailInfo: any) => {
  const [assigneeValue, setAssigneeValue] = useState<any>();
  const [aloOptions, setAloOptions] = useState<any>([]);

  const [checked, setChecked] = useState<boolean>(false);

  useEffect(() => {
    if (!detailInfo) return;
    const assignees: Array<any> = detailInfo?.assignees ?? [];
    const assigneeValues: Array<any> = getOptionsByValues(assignees);
    setAssigneeValue(assigneeValues);

    const specialStaffInCharges = detailInfo?.specialStaffInCharges ?? [];
    const specialStaffInChargesValues: Array<any> = getOptionsByValues(
      specialStaffInCharges,
    );
    setAloOptions(specialStaffInChargesValues);
    setChecked(detailInfo?.specialStaffInCharges?.length > 0);
  }, [detailInfo]);

  return {
    checked,
    assigneeValue,
    aloOptions,
  };
};

export default useWorkPerform;
