import { userAreas } from '../../src/config/areas';
import { signedInTest as test } from '../../src/fixtures/signed-in';

test.describe('Staging areas', () => {
  for (const area of userAreas) {
    test(`${area.brief}: ${area.heading} opens`, async ({ section }) => {
      await section.open(area.path, area.heading);
    });
  }
});
