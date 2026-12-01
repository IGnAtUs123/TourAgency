const express = require('express');

const app = express();
app.use(express.json());
app.use('/api', require('./routes/health'));

if (require.main === module) {
  const PORT = process.env.PORT || 3000;
  app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
  });
}

module.exports = app;
// test hook
