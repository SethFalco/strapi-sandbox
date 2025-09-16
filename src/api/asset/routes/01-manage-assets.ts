export default {
  routes: [
    {
      method: 'POST',
      path: '/asset/:id/asset-status',
      handler: 'asset.setAssetStatus',
      config: {
        auth: false, // TODO: I'm struggling so much with auth. T^T
      }
    },
  ]
}
