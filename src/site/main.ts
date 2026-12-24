import './lang.ts';
import './pay.ts';
import './chat.ts';

// 3D-сцена грузится отдельно: тексты, оплата и чат работают и без неё
import('./scene.js').catch((err) => console.warn('3D-сцена не запустилась', err));
