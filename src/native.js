import { LocalNotifications } from '@capacitor/local-notifications';
import { Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';
window.NativeBridge = { LocalNotifications, Filesystem, Share };
