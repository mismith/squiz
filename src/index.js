import firebase, { authReady, isOwner } from './helpers/firebase';
import React from 'react';
import ReactDOM from 'react-dom';
import { MuiThemeProvider, createMuiTheme } from '@material-ui/core/styles';
import App from './App';

const theme = createMuiTheme({
  palette: {
    type: 'dark',
    primary: {
      main: '#1db954',
      contrastText: '#fff',
    },
    secondary: {
      main: '#ff00e6',
    },
  },
});

authReady.then(() => {
ReactDOM.render((
  <MuiThemeProvider theme={theme}>
    <App />
  </MuiThemeProvider>
), document.getElementById('root'));

const ownerButton = document.createElement('button');
ownerButton.textContent = isOwner(firebase.auth().currentUser) ? 'Owner signed in' : 'Owner sign-in';
ownerButton.disabled = isOwner(firebase.auth().currentUser);
ownerButton.style.cssText = 'position:fixed;right:12px;bottom:12px;z-index:10000;font:12px sans-serif;padding:6px 10px;';
ownerButton.onclick = () => firebase.auth().signInWithPopup(new firebase.auth.GoogleAuthProvider()).then(() => window.location.reload()).catch(error => alert(error.message));
document.body.appendChild(ownerButton);
}).catch(error => { console.error(error); document.getElementById('root').textContent = 'Unable to connect. Please reload to try again.'; });
