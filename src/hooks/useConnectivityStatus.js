import { useCallback, useEffect } from 'react';

import firebase, { ServerValue, isOwner } from '../helpers/firebase';

export default function useConnectivityStatus(ref, key = 'inactive') {
  const setInactive = useCallback(async to => { // @TODO: avoid possible async races when setting
    const parent = (await ref.once('value')).val();
    if (parent && (parent.ownerUid === firebase.auth().currentUser?.uid || isOwner(firebase.auth().currentUser))) {
      const childRef = ref.child(key);
      const isInactive = (await childRef.once('value')).val();
      if ((isInactive && !to) || (!isInactive && to)) {
        await childRef.set(to);
      }
    }
  }, [ref, key]);

  useEffect(() => {
    // activate on load
    setInactive(null);

    // monitor tab changes
    const handleVisibilityChange = () => {
      setInactive(document.hidden ? ServerValue.TIMESTAMP : null);
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    // monitor tab closes
    const handleBeforeUnload = () => {
      setInactive(ServerValue.TIMESTAMP);
    };
    document.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      handleBeforeUnload();

      document.removeEventListener('visibilitychange', handleVisibilityChange);
      document.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, []);
}
