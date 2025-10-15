git clone https://github.com/Dev-007-cretor/mea_tec_case_study.git
cd mea_tec_case_study/backend

npm install // instal dependencies

//.env_file 
MONGO_URI=mongodb+srv://devpep2003:lysQcMhSOz9yMgBp@cluster0.uls0omh.mongodb.net/
JWT_SECRET=d4a5f3e012f09b38cfa54d4b7e33df4a86e8b8c02d2bb97d3e91c3f80a56b09a0f9a5a874e3a54f4b2a4d8b6f7d0d6e9
PORT=3000

npm run dev // run server

mongo db schema
user schema
{
  name: String,
  email: String,
  password: String
}

habit schema
{
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  description: String,
  frequency: { type: String, enum: ['daily', 'weekly'] },
  tags: [String],
  reminderTime: String
}

user register schema
{
  "name": "John",
  "email": "john@example.com",
  "password": "123456"
}

login schema 
{
  "email": "john@example.com",
  "password": "123456"
}

Habit Routes
Create Habit

POST /api/habits

{
  "title": "Morning Run",
  "description": "Run for 20 minutes",
  "frequency": "daily"
}

 Get All Habits

GET /api/habits

 Get Habit by ID

GET /api/habits/:id

 Update Habit

PUT /api/habits/:id

{
  "title": "Evening Run",
  "frequency": "weekly"
}

 Delete Habit

DELETE /api/habits/:id

 Habit Tracking Routes
 Mark Habit as Completed (Today)

POST /api/habits/:id/track

Response

{
  "message": "Habit marked as completed for today"
}

Get Last 7 Days History

GET /api/habits/:id/history

Response

[
  { "date": "2025-10-10", "completed": true },
  { "date": "2025-10-09", "completed": false }
]

