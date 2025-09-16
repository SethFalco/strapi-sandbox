/**
 * asset controller
 */

import { factories } from '@strapi/strapi'

export default factories.createCoreController('api::asset.asset', ({ strapi }) => ({
  async setAssetStatus(ctx) {
    const body = ctx.request.body;

    if (!body.assetStatus) {
      ctx.status = 400;
      return;
    }

    const documentId = ctx.path.split('/')[3];
    const assetStatus = body.assetStatus;

    await strapi.documents('api::asset.asset').update({
      documentId,
      data: {
        assetStatus,
      }
    });

    ctx.status = 204;
  },
}));
