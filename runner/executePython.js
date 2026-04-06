const { exec } = require("child_process");
const fs = require("fs");
const path = require("path");

const executePython = (code) => {
  return new Promise((resolve, reject) => {
    const jobId = Date.now();
    const dir = path.join(__dirname, `../temp/${jobId}`);

    fs.mkdirSync(dir, { recursive: true });

    const filePath = path.join(dir, "code.py");
    fs.writeFileSync(filePath, code);

    // ⚠️ IMPORTANT: absolute path for docker mount
    const command = `python3 ${filePath}`;

    exec(command, { timeout: 5000 }, (error, stdout, stderr) => {
      // cleanup
      fs.rmSync(dir, { recursive: true, force: true });

      if (error) return reject(stderr || error.message);
      if (stderr) return reject(stderr);

      resolve(stdout);
    });
  });
};

module.exports = executePython;
