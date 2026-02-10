module.exports = {
  apps: [{
    name: 'data-uni-miner',
    script: 'neurons/miner.py',
    interpreter: '/home/brian/miniconda3/envs/data-uni/bin/python',
    args: '--netuid 254 --subtensor.network test --wallet.name default --wallet.hotkey default --gravity',
    cwd: '/home/brian/data-universe',
    env: {
      PYTHONPATH: '/home/brian/data-universe'
    },
    autorestart: true,
    watch: false,
    max_memory_restart: '2G',
    error_file: '~/.pm2/logs/data-uni-miner-error.log',
    out_file: '~/.pm2/logs/data-uni-miner-out.log',
    log_date_format: 'YYYY-MM-DD HH:mm:ss'
  }]
};

