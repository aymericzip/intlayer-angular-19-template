import { Location } from '@angular/common';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { useLocale } from 'angular-intlayer';
import { getLocalizedUrl } from 'intlayer';

/**
 * `useLocale` whose `setLocale` also moves to the localized URL of the current
 * page: the route then hands the new locale to the page. The hash is left out
 * of the navigation, or anchor scrolling would jump to its card, then put back.
 * Call it in a constructor or a field initializer.
 */
export const injectLocaleSwitch = () => {
  const router = inject(Router);
  const location = inject(Location);

  return useLocale({
    onLocaleChange: async (locale) => {
      const localizedUrl = getLocalizedUrl(location.path(true), locale);
      const [urlWithoutHash = '/'] = localizedUrl.split('#');

      await router.navigateByUrl(urlWithoutHash);

      if (localizedUrl !== urlWithoutHash) location.replaceState(localizedUrl);
    },
  });
};
