# Minor edit
const pipelineService = require('../pipelineService');
const fs = require('fs');
const path = require('path');
const config = require('../config');

describe('pipelineService', () => {
  beforeEach(() => {
    jest.resetAllMocks();
  });

  it('should create a new pipeline', async () => {
    const pipeline = { name: 'my-pipeline' };
    await pipelineService.createPipeline(pipeline);
    const pipelinePath = path.join(__dirname, config.pipelineDir, pipeline.name);
    expect(fs.existsSync(pipelinePath)).toBe(true);
  });

  it('should list all pipelines', async () => {
    const pipelines = await pipelineService.listPipelines();
    expect(pipelines).toBeInstanceOf(Array);
  });

  it('should delete a pipeline', async () => {
    const pipeline = { name: 'my-pipeline' };
    await pipelineService.createPipeline(pipeline);
    await pipelineService.deletePipeline(pipeline.name);
    const pipelinePath = path.join(__dirname, config.pipelineDir, pipeline.name);
    expect(fs.existsSync(pipelinePath)).toBe(false);
  });
});