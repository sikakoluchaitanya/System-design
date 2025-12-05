// k6 testing code for post-producer service

import http from 'k6/http';
import { check, sleep } from 'k6';

export let options = {
    vus: 50, // number of virtual users
    duration: '30s', // test duration
};

export default function () {
    const url = 'http://localhost:3000/create-post'; // URL of the post-producer service
    const payload = JSON.stringify({
        title: `Post Title ${Math.random().toString(36).substring(7)}`,
        content: `This is a sample post content ${Math.random().toString(36).substring(7)}`,
    });

    const params = {
        headers: {
            'Content-Type': 'application/json',
        },
    };

    let res = http.post(url, payload, params);

    check(res, {
        'is status 201': (r) => r.status === 201,
        'response has id': (r) => JSON.parse(r.body).hasOwnProperty('id'),
    });

    sleep(1); // wait for 1 second before the next iteration
}

