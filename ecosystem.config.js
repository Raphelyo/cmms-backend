module.exports = {
  apps: [{
    name: "cmms",
    script: "dist/main.js",
    cwd: "/root/projetos/cmms-backend",
    instances: 1,
    exec_mode: "fork",
    autorestart: true,
    env_file: ".env",
    env: { HOST: "192.0.0.63", PORT: 3000, NODE_ENV: "production" },
    max_memory_restart: "512M"
  }]
}
