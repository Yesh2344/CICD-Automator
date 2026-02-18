const fs = require('fs');
const path = require('path');
const logger = require('./logger');
const config = require('./config');

const pipelinesDir = path.join(__dirname, config.pipelineDir);

async function createPipeline(pipeline) {
  try {
    const pipelinePath = path.join(pipelinesDir, pipeline.name);
    await fs.promises.mkdir(pipelinePath, { recursive: true });
    await fs.promises.writeFile(path.join(pipelinePath, 'pipeline.json'), JSON.stringify(pipeline, null, 2));
    return pipeline;
  } catch (error) {
    logger.error(error);
    throw error;
  }
}

async function listPipelines() {
  try {
    const pipelines = await fs.promises.readdir(pipelinesDir);
    return pipelines.map(pipeline => ({ name: pipeline }));
  } catch (error) {
    logger.error(error);
    throw error;
  }
}

async function deletePipeline(pipelineName) {
  try {
    const pipelinePath = path.join(pipelinesDir, pipelineName);
    await fs.promises.rmdir(pipelinePath, { recursive: true });
  } catch (error) {
    logger.error(error);
    throw error;
  }
}

module.exports = {
  createPipeline,
  listPipelines,
  deletePipeline,
};