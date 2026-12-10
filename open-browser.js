
const { exec } = require("child_process");

setTimeout(() => {
    exec('start "" "http://localhost:8081"');
    exec('start "" "http://localhost:8080"');
}, 5000);