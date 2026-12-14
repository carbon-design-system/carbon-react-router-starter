/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import type { ReactNode } from 'react';
import { Column, Grid, Heading, Section } from '@carbon/react';
import classNames from 'classnames';
import styles from './WelcomeCallout.module.scss';

interface WelcomeCalloutProps {
  children?: ReactNode;
  className?: string;
  heading: string;
  /** Layout variant, adds the row spacing used by the tile sections */
  variant?: 'about' | 'features';
}

export const WelcomeCallout = ({ children, className, heading, variant }: WelcomeCalloutProps) => {
  return (
    <Section
      as={Grid}
      className={classNames(
        styles.callout,
        variant === 'about' && styles.calloutAbout,
        variant === 'features' && styles.calloutFeatures,
        className,
      )}
    >
      <Column sm={4} md={4} lg={8} xlg={4}>
        <Heading className={styles.heading}>↳ {heading}</Heading>
      </Column>
      {children}
    </Section>
  );
};
