import '@georapbox/clipboard-copy-element/dist/clipboard-copy-defined.js';
import '@georapbox/web-share-element/dist/web-share-defined.js';
import '@georapbox/files-dropzone-element/dist/files-dropzone-defined.js';
import '@georapbox/tab-group/dist/tab-group-defined.js';
import '@georapbox/modal-element/dist/modal-element-defined.js';
import 'construct-style-sheets-polyfill/dist/adoptedStyleSheets.js';
import { styleSheets } from './helpers/styles.js';
import './components/add-feed.js';
import './components/feeds-list.js';
import './components/feed-reader.js';

document.adoptedStyleSheets = styleSheets;
