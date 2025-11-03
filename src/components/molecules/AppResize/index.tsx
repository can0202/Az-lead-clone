import { memo, useEffect, useState } from 'react';
import { Panel, PanelGroup } from 'react-resizable-panels';
import * as ReactIs from 'react-is';

import useViewportHeight from 'hook/useViewportHeight';

import ResizeHandle from './ResizeHandle';
import styles from './styles.module.css';
type AppResizeProp = {
  hiddenSecondChild: boolean;
  firstChild: React.ReactNode;
  secondChild: React.ReactNode | React.ReactFragment;
};
const AppResize = (prop: AppResizeProp) => {
  const { hiddenSecondChild, firstChild, secondChild } = prop;
  const [showLeftPanel, setShowLeftPanel] = useState(false);
  const viewPort = useViewportHeight();
  useEffect(() => {
    setShowLeftPanel(true);
  }, []);
  return (
    showLeftPanel && (
      <div className={styles.Container}>
        <div className={styles.BottomRow}>
          <PanelGroup autoSaveId="example" direction="vertical">
            <Panel
              className={styles.Panel}
              defaultSizePercentage={65}
              collapsible={true}
              order={1}
              maxSizePixels={500}
            >
              {firstChild}
            </Panel>

            {!hiddenSecondChild &&
              ReactIs.typeOf(secondChild) !== ReactIs.Fragment && (
                <>
                  <ResizeHandle />
                  <Panel
                    className={styles.Panel}
                    collapsible={true}
                    order={2}
                    maxSizePixels={500}
                  >
                    <div className={styles.PanelContent}>{secondChild}</div>
                  </Panel>
                </>
              )}
          </PanelGroup>
        </div>
      </div>
    )
  );
};

export default memo(AppResize);
