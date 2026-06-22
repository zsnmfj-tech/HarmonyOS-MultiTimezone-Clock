import UIAbility from '@ohos.app.ability.UIAbility';
import hilog from '@ohos.hilog';
import window from '@ohos.window';

const TAG: string = 'EntryAbility';
const DOMAIN: number = 0xFF00;

export default class EntryAbility extends UIAbility {
  onCreate(want, launchParam) {
    hilog.info(DOMAIN, TAG, `%{public}s`, 'Ability onCreate');
  }

  onDestroy() {
    hilog.info(DOMAIN, TAG, `%{public}s`, 'Ability onDestroy');
  }

  onWindowStageCreate(windowStage: window.WindowStage) {
    // Main window is created, set main page for this ability
    hilog.info(DOMAIN, TAG, `%{public}s`, 'Ability onWindowStageCreate');

    windowStage.loadContent('pages/Index', (err, data) => {
      if (err.code) {
        hilog.error(DOMAIN, TAG, 'Failed to load the content. Cause: %{public}s', JSON.stringify(err) ?? '');
        return;
      }
      hilog.info(DOMAIN, TAG, 'Succeeded in loading the content. Data: %{public}s', JSON.stringify(data) ?? '');
    });
  }

  onWindowStageDestroy() {
    // The main window is destroyed, release related resources
    hilog.info(DOMAIN, TAG, `%{public}s`, 'Ability onWindowStageDestroy');
  }

  onForeground() {
    // Ability has brought to the foreground
    hilog.info(DOMAIN, TAG, `%{public}s`, 'Ability onForeground');
  }

  onBackground() {
    // Ability has brought to the background
    hilog.info(DOMAIN, TAG, `%{public}s`, 'Ability onBackground');
  }
}
