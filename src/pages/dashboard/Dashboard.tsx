/**
 * Copyright IBM Corp. 2025, 2026
 *
 * This source code is licensed under the Apache-2.0 license found in the
 * LICENSE file in the root directory of this source tree.
 */

import { useTranslation } from 'react-i18next';

import { Footer } from '../../components/footer/Footer';
import { PageLayout } from '../../layouts/page-layout';
import { PageHeader } from '@carbon/ibm-products';
import DashboardURLParameters from './DashboardURLParameters';
import DashboardNumberTiles from './DashboardNumberTiles';
import DashboardVisualizations from './DashboardVisualizations';
import styles from './dashboard.module.scss';

const Dashboard = () => {
  const { t } = useTranslation();

  return (
    <PageLayout fallback={<p>{t('dashboard.loading', 'Loading dashboard page...')}</p>}>
      <PageHeader title={t('dashboard.title', 'Dashboard')} className={styles.header} />

      <DashboardURLParameters />

      <DashboardNumberTiles />

      <DashboardVisualizations />

      <Footer />
    </PageLayout>
  );
};

export default Dashboard;
