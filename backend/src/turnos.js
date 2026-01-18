import express from 'express';
import { DataTypes } from 'sequelize';
import { sequelize } from './db.js';
const Turno = sequelize.define('turno',{
  nombre:DataTypes.STRING,
  servicio:DataTypes.STRING,
  fecha:DataTypes.DATE
});
await Turno.sync();
const r = express.Router();
r.post('/', async(req,res)=>res.json(await Turno.create(req.body)));
r.get('/', async(req,res)=>res.json(await Turno.findAll()));
export default r;
