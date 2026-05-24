require('dotenv').config();
const mongoose = require('mongoose');
const StudioClass = require('../models/StudioClass.model');
const User = require('../models/User.model');

const classes = [

  // Понеділок 
  { name: 'Power Fitness', trainer: 'Бабіцька Маргарита', time: '09:00', day: 'Пн', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Power Pilates', trainer: 'Бабіцька Маргарита', time: '10:00', day: 'Пн', spots: 10, color: '#4361ee', category: 'pilates' },
  { name: 'Jumping+Power Fitness', trainer: 'Гнат Даша', time: '17:30', day: 'Пн', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'TRX', trainer: 'Бабіцька Маргарита', time: '18:30', day: 'Пн', spots: 8, color: '#264653', category: 'strength' },
  { name: 'Stretching', trainer: 'Гнат Даша', time: '18:30', day: 'Пн', spots: 10, color: '#2a9d8f', category: 'stretch' },
  { name: 'Fitness + Stretching', trainer: 'Гнат Даша', time: '19:30', day: 'Пн', spots: 12, color: '#2a9d8f', category: 'stretch' },
  { name: 'FLT', trainer: "Хімчинська Мар'яна", time: '19:30', day: 'Пн', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Jumping', trainer: 'Бойко Ірина', time: '20:30', day: 'Пн', spots: 12, color: '#f4a261', category: 'cardio' },

  // Вівторок
  { name: 'Fitness', trainer: "Хімчинська Мар'яна", time: '09:00', day: 'Вт', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'TRX', trainer: "Хімчинська Мар'яна", time: '18:30', day: 'Вт', spots: 8, color: '#264653', category: 'strength' },
  { name: 'Basic Step', trainer: 'Бойко Ірина', time: '19:30', day: 'Вт', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'Jumping', trainer: "Хімчинська Мар'яна", time: '19:30', day: 'Вт', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'Fitness', trainer: 'Бабіцька Маргарита', time: '19:30', day: 'Вт', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Stretching', trainer: 'Бабіцька Маргарита', time: '20:30', day: 'Вт', spots: 10, color: '#2a9d8f', category: 'stretch' },

  // Середа
  { name: 'Power Fitness', trainer: 'Бабіцька Маргарита', time: '09:00', day: 'Ср', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Power Pilates', trainer: 'Бабіцька Маргарита', time: '10:00', day: 'Ср', spots: 10, color: '#4361ee', category: 'pilates' },
  { name: 'Jumping+Power Fitness', trainer: 'Гнат Даша', time: '17:30', day: 'Ср', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'TRX', trainer: 'Філоновська Надія', time: '18:30', day: 'Ср', spots: 8, color: '#264653', category: 'strength' },
  { name: 'Stretching', trainer: 'Гнат Даша', time: '18:30', day: 'Ср', spots: 10, color: '#2a9d8f', category: 'stretch' },
  { name: 'Fitness + Stretching', trainer: 'Гнат Даша', time: '19:30', day: 'Ср', spots: 12, color: '#2a9d8f', category: 'stretch' },
  { name: 'HIIT Pilates', trainer: "Хімчинська Мар'яна", time: '19:30', day: 'Ср', spots: 10, color: '#4361ee', category: 'pilates' },
  { name: 'Jumping', trainer: 'Горюк Богдана', time: '20:30', day: 'Ср', spots: 12, color: '#f4a261', category: 'cardio' },

  // Четвер 
  { name: 'Fitness', trainer: "Хімчинська Мар'яна", time: '09:00', day: 'Чт', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Jumping+Power Fitness', trainer: 'Горюк Богдана', time: '17:30', day: 'Чт', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'TRX', trainer: "Хімчинська Мар'яна", time: '18:30', day: 'Чт', spots: 8, color: '#264653', category: 'strength' },
  { name: 'Fitness + Stretching', trainer: 'Гнат Даша', time: '18:30', day: 'Чт', spots: 10, color: '#2a9d8f', category: 'stretch' },
  { name: 'Jumping', trainer: "Хімчинська Мар'яна", time: '19:30', day: 'Чт', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'Fitness', trainer: 'Філоновська Надія', time: '19:30', day: 'Чт', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Stretching', trainer: 'Філоновська Надія', time: '20:30', day: 'Чт', spots: 10, color: '#2a9d8f', category: 'stretch' },

  // П'ятниця
  { name: 'Power Fitness', trainer: 'Бабіцька Маргарита', time: '09:00', day: 'Пт', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Power Pilates', trainer: 'Бабіцька Маргарита', time: '10:00', day: 'Пт', spots: 10, color: '#4361ee', category: 'pilates' },
  { name: 'Jumping+Power Fitness', trainer: 'Гнат Даша', time: '17:30', day: 'Пт', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'TRX', trainer: 'Горюк Богдана', time: '18:30', day: 'Пт', spots: 8, color: '#264653', category: 'strength' },
  { name: 'Stretching', trainer: 'Гнат Даша', time: '18:30', day: 'Пт', spots: 10, color: '#2a9d8f', category: 'stretch' },
  { name: 'Fitness + Stretching', trainer: 'Гнат Даша', time: '19:30', day: 'Пт', spots: 12, color: '#2a9d8f', category: 'stretch' },
  { name: 'FLT', trainer: "Хімчинська Мар'яна", time: '19:30', day: 'Пт', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Power Pilates', trainer: 'Горюк Богдана', time: '19:30', day: 'Пт', spots: 10, color: '#4361ee', category: 'pilates' },
  { name: 'Jumping', trainer: 'Горюк Богдана', time: '20:30', day: 'Пт', spots: 12, color: '#f4a261', category: 'cardio' },

  // Субота
  { name: 'HIIT Pilates', trainer: "Хімчинська Мар'яна", time: '10:00', day: 'Сб', spots: 10, color: '#4361ee', category: 'pilates' },
  { name: 'Power Fitness', trainer: 'Горюк Богдана', time: '15:00', day: 'Сб', spots: 12, color: '#1d3557', category: 'strength' },
  { name: 'Stretching', trainer: 'Горюк Богдана', time: '16:00', day: 'Сб', spots: 10, color: '#2a9d8f', category: 'stretch' },

  // Неділя
  { name: 'Jumping+Fitness', trainer: "Хімчинська Мар'яна", time: '10:00', day: 'Нд', spots: 12, color: '#f4a261', category: 'cardio' },
  { name: 'Stretching', trainer: "Хімчинська Мар'яна", time: '11:00', day: 'Нд', spots: 10, color: '#2a9d8f', category: 'stretch' },
];

const demoUser = {
  name: 'Анна',
  email: 'ganna@gmail.com',
  password: 'password123',
  goal: 'lose_weight',
  weight: 65,
};

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ellipse_db');
    console.log(' Connected to MongoDB');

    await StudioClass.deleteMany({});
    await StudioClass.insertMany(classes);
    console.log(` Inserted ${classes.length} studio classes`);

    const existing = await User.findOne({ email: demoUser.email });
    if (!existing) {
      await User.create(demoUser);
      console.log(' Demo user created: ganna@gmail.com');
    }

    console.log(' Seed completed!');
    process.exit(0);
  } catch (err) {
    console.error(' Seed error:', err.message);
    process.exit(1);
  }
}

seed();