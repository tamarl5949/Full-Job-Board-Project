// app.js
import express from 'express';
import mongoose from 'mongoose';
import AdvertiserRoute from "./route/AdvertiserRouter.js";
import CategoryRoute from "./route/CategoryRouter.js";
import JobRoute from "./route/JobRouter.js";
import cors from 'cors';
import dotenv from 'dotenv'
import Category from './model/Category.js';

const app = express();
dotenv.config()
app.use(cors());
app.use(express.json());
app.use(express.static('image'))

app.use("/advertiser", AdvertiserRoute);
app.use("/category", CategoryRoute);
app.use("/job", JobRoute);

// mongoose.connect("mongodb://0.0.0.0:27017/project")
//     .then(() => { console.log("connect to mongo"); })
//     .catch((e) => { console.log(e.message); });

mongoose.connect("mongodb://0.0.0.0:27017/project")
  .then(async () => {
    console.log("connect to mongo");
    const count = await Category.countDocuments();
    if (count === 0) {
      await Category.create([
        { name: 'משרה מלאה' },
        { name: 'חלקית' },
        { name: 'מהבית' },
        { name: 'סטודנטית' }
      ]);
      console.log('Default categories initialized successfully!');
    }
  })
  .catch(err => console.error('Could not connect to MongoDB', err));

  app.listen(5000, () => {
    console.log(5000);
});