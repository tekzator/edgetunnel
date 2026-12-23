import { connect } from 'cloudflare:sockets';
export default { async fetch(req, env) { return new Response('diag ok uuid=' + (env.UUID ? 'set' : 'unset') + ' connect=' + typeof connect); } };


