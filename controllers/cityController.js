const { City } = require("../models");
const express = require("express");
const router = express.Router();
// 查找城市信息
// 底层：统一查询，返回完整记录
async function findCityByName(name) {
  return City.findOne({ where: { name } });
}

// 中层：天气模块用的裁剪版
async function getLatLon(cityName) {
  const city = await findCityByName(cityName);
  if (!city) return null;
  return { cityName, lat: city.lat, lon: city.lon, cityId: city.city_id };
}

// 顶层：对外接口用完整记录
router.get('/city', async (req, res) => {
  const { location } = req.query;
  if (!location) return res.status(400).json({ code: 400, message: '缺少 location' });
  const city = await findCityByName(location);
  if (!city) return res.status(404).json({ code: 404, message: '城市不存在' });
  res.json({ code: 200, message: 'success', data: city });
});
module.exports = {
  getLatLon,
  router
}