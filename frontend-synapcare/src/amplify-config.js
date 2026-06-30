import { Amplify } from 'aws-amplify';


// Solo el hostname, sin protocolo (Amplify lo agrega internamente)
// Encuéntralo en: Cognito → User pool → App integration → Domain
const COGNITO_DOMAIN = 'us-east-2p6dp8gpwb.auth.us-east-2.amazoncognito.com';

const IS_DEV  = import.meta.env.DEV;
const APP_URL = IS_DEV
  ? 'http://localhost:5173'
  : 'https://synapcare.morillospinedo.com';

Amplify.configure({
  Auth: {
    Cognito: {
      userPoolId:       'us-east-2_P6dp8GpWB',
      userPoolClientId: '5gjr0p0lul5l1pqiaarvtutf9g',
      loginWith: {
        oauth: {
          domain:          COGNITO_DOMAIN,
          scopes:          ['openid', 'email', 'profile', 'phone'],
          redirectSignIn:  [`${APP_URL}/inicio`],
          redirectSignOut: [`${APP_URL}/`],
          responseType:    'code',
        },
      },
    },
  },
});
