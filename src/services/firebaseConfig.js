import AsyncStorage from '@react-native-async-storage/async-storage';
import { initializeApp } from 'firebase/app';
import { getAuth, getReactNativePersistence, initializeAuth } from 'firebase/auth';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: 'AIzaSyCyvMLmBzYM_QgRhfSAb_dFcLK4FBTJ70c',
  authDomain: 'exemplo-psaii.firebaseapp.com',
  projectId: 'exemplo-psaii',
  storageBucket: 'exemplo-psaii.firebasestorage.app',
  messagingSenderId: '245617162250',
  appId: '1:245617162250:web:b43a38655465534ffa87f3',
};

const app = initializeApp(firebaseConfig);

export const auth =
  Platform.OS === 'web'
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });

export const db = getFirestore(app);
