/* global FastBoot */
import { clearHtml } from 'ember-cli-fastboot/instance-initializers/clear-double-boot';

export default {
  name: 'clear-double-boot',

  initialize(instance) {
    if (typeof FastBoot !== 'undefined') {
      return;
    }

    const router = instance.lookup('service:router');
    if (router) {
      const cleanup = () => {
        clearHtml();
        router.off('routeDidChange', cleanup);
      };
      router.on('routeDidChange', cleanup);
    } else {
      clearHtml();
    }
  },
};
