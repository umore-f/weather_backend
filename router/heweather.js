const express = require('express')
const router = express.Router()
const axios = require('axios');
const { getValidToken } = require('../token')
const { getYesterdayFormatted } = require('../utils/helpers')
const { getLatLon } = require('../controllers/cityController')


router.get('/hf_city', async (req, res) => {
    try {
        const { number } = req.query
        const token = await getValidToken();
        const response = await axios.get(`https://${process.env.API_HOST}/geo/v2/city/lookup`, {
            params: { number },
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('和风天气API错误:', error.response?.data || error.message);
        res.status(500).json({ error: '获取城市信息失败' });
    }
})
router.get('/hf_top', async (req, res) => {
    try {
        const { number } = req.query
        const token = await getValidToken();
        const response = await axios.get(`https://${process.env.API_HOST}/geo/v2/city/top`, {
            params: { number },
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        res.json(response.data);
    } catch (error) {
        console.error('和风天气API错误:', error.response?.data || error.message);
        res.status(500).json({ error: '获取实时天气失败' });
    }
})
router.get('/hf_now', async (req, res) => {
    try {
        const { location } = req.query;
        if (!location) {
            return res.status(400).json({ error: '缺少 location 参数' });
        }
        const city = await getLatLon(location);
        if (!city) {
            return res.status(404).json({ error: '未找到该城市' });
        }
        const token = await getValidToken();
        const response = await axios.get(
            `https://${process.env.API_HOST}/weather/v1/current/${city.lat}/${city.lon}`,
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                timeout: 5000, 
            }
        );
        res.json(response.data);
    } catch (error) {
        console.error('和风天气API错误:', error.response?.data || error.message);
        res.status(500).json({ error: '获取实时天气失败' });
    }
})
router.get('/hf_hours', async (req, res) => {
    try {
        const { location } = req.query;
        if (!location) {
            return res.status(400).json({ error: '缺少 location 参数' });
        }
        const city = await getLatLon(location);
        if (!city) {
            return res.status(404).json({ error: '未找到该城市' });
        }
        const token = await getValidToken();
        const response = await axios.get(
            `https://${process.env.API_HOST}/weather/v1/hourly/${city.lat}/${city.lon}`,
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                timeout: 5000, 
            }
        );
        res.json(response.data);
    } catch (error) {
        console.error('和风天气API错误:', error.response?.data || error.message);
        res.status(500).json({ error: '获取时天气失败' });
    }
})
router.get('/hf_next_days', async (req, res) => {
    try {
        const { location } = req.query;
        if (!location) {
            return res.status(400).json({ error: '缺少 location 参数' });
        }
        const city = await getLatLon(location);
        if (!city) {
            return res.status(404).json({ error: '未找到该城市' });
        }
        const token = await getValidToken();
        const response = await axios.get(
            `https://${process.env.API_HOST}/weather/v1/daily/${city.lat}/${city.lon}`,
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                timeout: 5000, 
            }
        );
        res.json(response.data);
    } catch (error) {
        console.error('和风天气API错误:', error.response?.data || error.message);
        res.status(500).json({ error: '获取天天气失败' });
    }
})
router.get('/hf_last_days', async (req, res) => {
    try {
        const { location } = req.query;
        if (!location) {
            return res.status(400).json({ error: '缺少 location 参数' });
        }
        const city = await getLatLon(location);
        if (!city) {
            return res.status(404).json({ error: '未找到该城市' });
        }
        
        const date = getYesterdayFormatted()
        const token = await getValidToken();
        const response = await axios.get(
            `https://${process.env.API_HOST}/v7/historical/weather`,
            {
                headers: {
                    'Authorization': `Bearer ${token}`
                },
                params: { location:city.cityId, date },
                timeout: 5000, 
            }
        );
        res.json(response.data);
    } catch (error) {
        console.error('和风天气API错误:', error.response?.data || error.message);
        res.status(500).json({ error: '获取天天气失败' });
    }
})
module.exports = router