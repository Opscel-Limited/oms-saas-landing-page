import { IFeatureDetail } from '@/types';
import { dashboardDetail } from './dashboard';
import { fieldServiceDetail } from './field-service';
import { jobsDetail } from './jobs';
import { customersDetail } from './customers';
import { certificatesDetail } from './certificates';
import { quotationsDetail } from './quotations';
import { defectsDetail } from './defects';
import { invoicingDetail } from './invoicing';
import { accountingIntegrationDetail } from './accounting-integration';
import { assetsDetail } from './assets';
import { dataImportDetail } from './data-import';
import { teamDetail } from './team';
import { templatesDetail } from './templates';
import { customerPortalDetail } from './customer-portal';
import { serviceContractsDetail } from './service-contracts';
import { purchaseOrdersDetail } from './purchase-orders';
import { remoteMonitoringDetail } from './remote-monitoring';
import { fireDoorInspectionsDetail } from './fire-door-inspections';
import { fireRiskAssessmentsDetail } from './fire-risk-assessments';
import { ramsDetail } from './rams';

// Export all feature details (ordered by typical user workflow)
export const featureDetails: IFeatureDetail[] = [
    dashboardDetail,
    fieldServiceDetail,
    jobsDetail,
    serviceContractsDetail,
    remoteMonitoringDetail,
    customersDetail,
    certificatesDetail,
    fireDoorInspectionsDetail,
    fireRiskAssessmentsDetail,
    ramsDetail,
    defectsDetail,
    quotationsDetail,
    invoicingDetail,
    purchaseOrdersDetail,
    accountingIntegrationDetail,
    customerPortalDetail,
    assetsDetail,
    dataImportDetail,
    teamDetail,
    templatesDetail,
];

// Helper function to get feature by slug
export const getFeatureBySlug = (slug: string): IFeatureDetail | undefined => {
    return featureDetails.find(feature => feature.slug === slug);
};

// Get all slugs for static generation
export const getAllFeatureSlugs = (): string[] => {
    return featureDetails.map(feature => feature.slug);
};
