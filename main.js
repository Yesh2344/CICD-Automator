# Minor edit
const express = require('express');
const app = express();
const logger = require('./logger');
const pipelineService = require('./pipelineService');
const config = require('./config');

app.use(express.json());

app.post('/pipelines', async (req, res) => {
  try {
    const pipeline = await pipelineService.createPipeline(req.body);
    res.status(201).json(pipeline);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Failed to create pipeline' });
  }
});

app.get('/pipelines', async (req, res) => {
  try {
    const pipelines = await pipelineService.listPipelines();
    res.json(pipelines);
  } catch (error) {
    logger.error(error);
    res.status(500).json({ message: 'Failed to list pipelines' });
  }
});

app.delete('/pipelines/:name', async (req, res) => {
  try {
    await pipelineService.deletePipeline(req.params.name);
    res.status(204).json();
  } catch (error) {
    logger.error(error);
    res.status(404).json({ message: 'Pipeline not found' });
  }
});

app.listen(config.port, () => {
  logger.info(`Server listening on port ${config.port}`);
});