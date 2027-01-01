/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { ReactNode } from 'react';
import { Column, Grid, Heading } from '@carbon/react';
import { useTranslation } from 'react-i18next';
import styles from './commonHeader.module.scss';

interface CommonHeaderProps {
  title: string;
  paragraphs: string[];
  action?: ReactNode;
}

export const CommonHeader = ({ title, paragraphs, action }: CommonHeaderProps) => {
  const { t } = useTranslation();
  return (
    <Grid as="header" className={styles.header}>
      <Column sm={4} md={8} lg={16}>
        <div className={styles.content}>
          <Heading className={styles.title}>{title}</Heading>
          <div className={styles.other}>
            {paragraphs.map((paragraph, i) => (
              <p key={`common-header-paragraph-${i}`}>{paragraph}</p>
            ))}
          </div>
          <div className={styles.imageBanner}>
            <img
              src="/icon.dark.svg?version=0.1.0"
              className={styles.logo}
              alt={t('commonHeader.logoAlt', 'fed-at-ibm logo')}
            />
          </div>
          {action}
        </div>
      </Column>
    </Grid>
  );
};
