import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { schemaTypes } from './sanity/schemas';
import { apiVersion, dataset, projectId } from './sanity/env';

export default defineConfig({
  name: 'central-pa-ghostbusters',
  title: 'Central PA Ghostbusters CMS',
  projectId: projectId || 'placeholder',
  dataset: dataset || 'production',
  basePath: '/studio',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site Settings')
              .child(S.document().schemaType('siteSettings').documentId('siteSettings')),
            S.listItem()
              .title('Home Page')
              .child(S.document().schemaType('homePage').documentId('homePage')),
            S.divider(),
            S.documentTypeListItem('event').title('Events'),
            S.documentTypeListItem('member').title('Team Members'),
            S.documentTypeListItem('galleryImage').title('Gallery'),
            S.documentTypeListItem('post').title('News / Blog'),
            S.documentTypeListItem('charity').title('Charity Partners'),
            S.documentTypeListItem('faq').title('FAQs'),
            S.divider(),
            S.documentTypeListItem('page').title('Pages'),
          ]),
    }),
    visionTool({ defaultApiVersion: apiVersion }),
  ],
  schema: {
    types: schemaTypes,
  },
});
