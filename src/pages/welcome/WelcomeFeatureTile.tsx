/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { Column, Tile } from '@carbon/react';
import styles from './WelcomeFeatureTile.module.scss';

interface WelcomeFeatureTileProps {
  title: string;
  feature: string;
}

export const WelcomeFeatureTile = ({ title, feature }: WelcomeFeatureTileProps) => {
  return (
    <Column className={styles.column} sm={2} md={4} lg={4}>
      <Tile title={title}>
        <strong>{feature}</strong>
      </Tile>
    </Column>
  );
};
