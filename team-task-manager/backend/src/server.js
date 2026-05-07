const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
  'mongodb+srv://sindhuja:sindhuja123@cluster0.tnyddrj.mongodb.net/taskmanager?retryWrites=true&w=majority&appName=Cluster0'
)
.then(() => {
  console.log('MongoDB Connected');
})
.catch((err) => {
  console.log(err);
});


// USER SCHEMA
const userSchema = new mongoose.Schema({
  email: String,
  password: String
});


// TASK SCHEMA
const taskSchema = new mongoose.Schema({
  title: String,
  status: String
});


// MODELS
const User = mongoose.model('User', userSchema);
const Task = mongoose.model('Task', taskSchema);


// HOME API
app.get('/', (req, res) => {
  res.send('Backend Running');
});


// REGISTER API
app.post('/api/register', async (req, res) => {

  try {

    const hashedPassword = await bcrypt.hash(
      req.body.password,
      10
    );

    const user = new User({
      email: req.body.email,
      password: hashedPassword
    });

    await user.save();

    res.json({
      message: 'User Registered'
    });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
});


// LOGIN API
app.post('/api/login', async (req, res) => {

  try {

    const user = await User.findOne({
      email: req.body.email
    });

    if (!user) {

      return res.status(400).json({
        message: 'User not found'
      });
    }

    const isMatch = await bcrypt.compare(
      req.body.password,
      user.password
    );

    if (!isMatch) {

      return res.status(400).json({
        message: 'Invalid Password'
      });
    }

    const token = jwt.sign(
      { id: user._id },
      'secretkey'
    );

    res.json({ token });

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
});


// GET TASKS
app.get('/api/tasks', async (req, res) => {

  try {

    const tasks = await Task.find();

    res.json(tasks);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
});


// ADD TASK
app.post('/api/tasks', async (req, res) => {

  try {

    const task = new Task({
      title: req.body.title,
      status: 'TODO'
    });

    await task.save();

    res.json(task);

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
});


// UPDATE TASK
app.put('/api/tasks/:id', async (req, res) => {

  try {

    const task = await Task.findById(req.params.id);

    if (task) {

      task.status = req.body.status;

      await task.save();

      res.json(task);

    } else {

      res.status(404).json({
        message: 'Task not found'
      });
    }

  } catch (err) {

    res.status(500).json({
      message: err.message
    });
  }
});


// SERVER
const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on ${PORT}`);
});