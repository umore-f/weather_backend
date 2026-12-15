const express = require('express');
const getWeatherRouter = require('./router/index');
const db = require('./models');
const getDataRouter = require('./controllers/index');
const { startScheduler } = require('./cron/weatherCron');
const cors = require('cors');

const app = express();
const PORT = 9000; // 统一端口

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 路由
app.use(getWeatherRouter);
app.use(getDataRouter);

// 404 处理（放在路由之后）
app.use((req, res) => {
    res.status(404).send('<h1>404 Not Found</h1>');
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on port ${PORT}`);
});
// 启动定时任务（不影响服务器启动）
console.log("数据采集进程启动，开始定时拉取天气...");
startScheduler();

// 保持进程运行（定时任务需要）
process.stdin.resume();