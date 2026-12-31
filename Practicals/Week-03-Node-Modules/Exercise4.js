import os from 'node:os';
import { inspect } from 'node:util';
import student from '../student.json' with { type: 'json' };

const gigabytes = bytes => (bytes / 1e9).toFixed(2);
console.log(`${student.name} (${student.id})`);
console.log('Temporary directory:', os.tmpdir());
console.log('Host and OS:', os.hostname(), os.platform(), os.release());
console.log('Uptime hours:', (os.uptime() / 3600).toFixed(2));
console.log('Memory in GB:', { total: gigabytes(os.totalmem()), free: gigabytes(os.freemem()) });
console.log('User:', inspect(os.userInfo()));
console.log('CPU entries:', inspect(os.cpus()));
console.log('Network entries:', inspect(os.networkInterfaces()));
