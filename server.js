import { PeerServer } from 'peer';

const server = PeerServer({
  port: process.env.PORT || 9000,
  path: '/peerjs',
  key: 'verdant-strike'
});

console.log('PeerJS server running on port', process.env.PORT || 9000);