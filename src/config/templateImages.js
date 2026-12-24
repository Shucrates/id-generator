// Images each template can draw in the editor.
// URLs must match canvasRenderer.js exactly (including ?v=2), or the browser downloads the file twice.
const TEMPLATE_IMAGES = {
  'mclovin-license': [
    '/mclovin-default-front.png',
    '/mclovin-default-back.png',
    '/mclovin-custom-front.png',
    '/mclovin-custom-back.png'
  ],
  'loki-tva-id': [
    '/tva-loki-default-front.png?v=2',
    '/tva-loki-back.png',
    '/tva-loki-custom-front.png'
  ]
};

const OSCORP_IMAGES = [
  '/richard-parker-default-front.png',
  '/richard-parker-default-front-notch.png',
  '/oscorp-custom-front-clean.png',
  '/oscorp-custom-front-clean-notch.png',
  '/oscorp-back-symbol.png',
  '/oscorp-back-symbol-notch.png',
  '/oscorp-back-qr-notch.png',
  '/oscorp-custom-back.png',
  '/richard-parker-default-back.png'
];

export function getTemplateImageUrls(templateId) {
  return TEMPLATE_IMAGES[templateId] || OSCORP_IMAGES;
}
