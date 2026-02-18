# Minor edit
# Minor edit
const dotenv = require('dotenv');

dotenv.config();

module.exports = {
  port: process.env.PORT,
  pipelineDir: process.env.PIPELINE_DIR,
};