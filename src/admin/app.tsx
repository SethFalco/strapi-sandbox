import type { StrapiApp } from '@strapi/strapi/admin';
import { SelectAssetStatus } from './sandbox/SelectAssetStatus';

export default {
  bootstrap(app: StrapiApp) {
    app.registerHook('Admin/CM/pages/ListView/inject-column-in-table', (args) => {
      if (args.layout.settings?.displayName !== 'Asset') {
        return args;
      }

      const displayedHeaders: any[] = args.displayedHeaders;
      const assetStatus = displayedHeaders.find((header) => header.label === 'assetStatus');

      if (assetStatus) {
        assetStatus.cellFormatter = (data: any) => (
          <SelectAssetStatus document={data} possibleValues={assetStatus.attribute.enum} />
        );
      }
      return args;
    });
  },
}
