// import { request, PERMISSIONS } from 'react-native-permissions';
// import { Platform } from 'react-native';

// export const requestPermissions = async () => {
//   if (Platform.OS === 'android') {
//     await request(PERMISSIONS.ANDROID.CAMERA);
//     await request(PERMISSIONS.ANDROID.RECORD_AUDIO);
//   }
// };

import { PermissionsAndroid, Platform } from 'react-native';

export const requestPermissions = async () => {
  if (Platform.OS === 'android') {
    try {
      const granted = await PermissionsAndroid.requestMultiple([
        PermissionsAndroid.PERMISSIONS.CAMERA,
        PermissionsAndroid.PERMISSIONS.RECORD_AUDIO,
      ]);

      console.log("Permission result:", granted);

      if (
        granted['android.permission.CAMERA'] !== PermissionsAndroid.RESULTS.GRANTED ||
        granted['android.permission.RECORD_AUDIO'] !== PermissionsAndroid.RESULTS.GRANTED
      ) {
        console.log("Permissions denied");
      }
    } catch (err) {
      console.warn(err);
    }
  }
};
