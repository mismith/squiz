import { useEffect, useState } from 'react';
import { useListVals, useObject } from 'react-firebase-hooks/database';
import firebase from 'firebase/app';
import 'firebase/database';
import 'firebase/auth';

export const config = {
  apiKey: 'AIzaSyBS0BG6UMr_sfYHr0-CjCcKxMKwcOcCJKw',
  authDomain: 'mismith.firebaseapp.com',
  databaseURL: 'https://mismith.firebaseio.com',
  projectId: 'firebase-mismith',
  storageBucket: 'firebase-mismith.appspot.com',
  messagingSenderId: '668345313266',
  appId: '1:668345313266:web:87c15ac57100ece8c26d6b',
};
export const app = firebase.initializeApp(config);
export const isOwner = user => !!user && ((user.email === 'murray@mismith.info' && user.emailVerified) || user.uid === 'facebook:120605287');
export const authReady = new Promise((resolve, reject) => {
  const stop = app.auth().onAuthStateChanged(user => {
    stop();
    if (user) resolve(user); else app.auth().signInAnonymously().then(result => resolve(result.user), reject);
  }, reject);
});

export const { ServerValue } = firebase.database;
export const database = app.database();
export const keyField = 'id';
export const refs = {
  games: () => database.ref('squiz/games'),
  game: gameID => refs.games().child(gameID),
  players: gameID => database.ref('squiz/games-players').child(gameID),
  player: (gameID, playerID) => refs.players(gameID).child(playerID),
  rounds: gameID => database.ref('squiz/games-rounds').child(gameID),
  round: (gameID, roundID) => refs.rounds(gameID).child(roundID),
  tracks: roundID => database.ref('squiz/rounds-tracks').child(roundID),
  track: (roundID, trackID) => refs.tracks(roundID).child(trackID),
  guesses: trackID => database.ref('squiz/tracks-players').child(trackID),
  guess: (trackID, playerID) => refs.guesses(trackID).child(playerID),
};
export function useLatestObjectVal(ref, options = undefined) {
  const [[value] = [], ...others] = useListVals(ref?.limitToLast(1), options);
  return [value, ...others];
}
export function useRefRemoved(ref, handler) {
  const [didExist, setDidExist] = useState(false);
  const [snap] = useObject(ref);
  const doesExist = snap?.exists();
  useEffect(() => {
    if (!didExist && doesExist) {
      setDidExist(true);
    }
    if (didExist && !doesExist) {
      handler();
    }
  }, [didExist, doesExist, handler]);
}

export default firebase;
